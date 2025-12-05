using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Hosting.WindowsServices;
using InternshipPortal.API.Data;
using InternshipPortal.API.Services;

var builder = WebApplication.CreateBuilder(args);

// Configure to run as Windows Service (only when not running in Development)
if (!builder.Environment.IsDevelopment())
{
    builder.Host.UseWindowsService();
}

// Configure to allow all hostnames (important for Android emulator and mobile devices)
builder.WebHost.ConfigureKestrel(options =>
{
    options.AllowSynchronousIO = true;
});

// Disable strict hostname validation
builder.WebHost.UseUrls("http://0.0.0.0:5143");

// Add services to the container.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
    {
        options.JsonSerializerOptions.ReferenceHandler = System.Text.Json.Serialization.ReferenceHandler.IgnoreCycles;
        options.JsonSerializerOptions.WriteIndented = true;
        options.JsonSerializerOptions.PropertyNamingPolicy = System.Text.Json.JsonNamingPolicy.CamelCase;
        options.JsonSerializerOptions.PropertyNameCaseInsensitive = true;
    });

// Add Swagger/OpenAPI
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(c =>
{
    c.SwaggerDoc("v1", new Microsoft.OpenApi.Models.OpenApiInfo
    {
        Title = "Internship Portal API",
        Version = "v1",
        Description = "API for managing internships, students, companies, assignments, and certificates",
        Contact = new Microsoft.OpenApi.Models.OpenApiContact
        {
            Name = "Internship Portal",
            Email = "support@internshipportal.com"
        }
    });
    
    // Include XML comments if available
    var xmlFile = $"{System.Reflection.Assembly.GetExecutingAssembly().GetName().Name}.xml";
    var xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFile);
    if (File.Exists(xmlPath))
    {
        c.IncludeXmlComments(xmlPath);
    }
});

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReactNative", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Add DbContext with error handling
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection") 
    ?? builder.Configuration.GetConnectionString("InternshipPortalContext");
    
if (string.IsNullOrEmpty(connectionString))
{
    Console.WriteLine("WARNING: Connection string is null or empty!");
    // Fallback to default connection string format
    connectionString = "Server=DESKTOP-9NTB2JP\\SQLEXPRESS;Database=InternshipPortalDB;Trusted_Connection=True;MultipleActiveResultSets=True;TrustServerCertificate=True";
}

builder.Services.AddDbContext<InternshipPortalContext>(options =>
{
    options.UseSqlServer(connectionString, sqlOptions =>
    {
        sqlOptions.EnableRetryOnFailure(
            maxRetryCount: 3,
            maxRetryDelay: TimeSpan.FromSeconds(5),
            errorNumbersToAdd: null);
    });
});

// Register Services
builder.Services.AddScoped<IUserService, UserService>();
builder.Services.AddScoped<ICompanyService, CompanyService>();
builder.Services.AddScoped<IStudentService, StudentService>();
builder.Services.AddScoped<IAssignmentService, AssignmentService>();
builder.Services.AddScoped<ICertificateService, CertificateService>();

var app = builder.Build();

// Configure the HTTP request pipeline.
// Enable CORS - must be before other middleware
app.UseCors("AllowReactNative");

// Add request logging middleware
app.Use(async (context, next) =>
{
    Console.WriteLine($"[{DateTime.Now:HH:mm:ss}] {context.Request.Method} {context.Request.Path}");
    Console.WriteLine($"  Host: {context.Request.Host}");
    Console.WriteLine($"  Content-Type: {context.Request.ContentType}");
    
    if (context.Request.Body.CanSeek)
    {
        context.Request.Body.Seek(0, SeekOrigin.Begin);
        using (var reader = new System.IO.StreamReader(context.Request.Body))
        {
            var body = await reader.ReadToEndAsync();
            if (!string.IsNullOrEmpty(body))
            {
                Console.WriteLine($"  Body: {body}");
            }
            context.Request.Body.Seek(0, SeekOrigin.Begin);
        }
    }
    
    await next();
});

// Add global exception handling middleware
app.UseExceptionHandler(errorApp =>
{
    errorApp.Run(async context =>
    {
        context.Response.StatusCode = 200; // Return 200 instead of 500
        context.Response.ContentType = "application/json";
        
        var exceptionHandlerPathFeature = context.Features.Get<Microsoft.AspNetCore.Diagnostics.IExceptionHandlerPathFeature>();
        var exception = exceptionHandlerPathFeature?.Error;
        
        if (exception != null)
        {
            Console.WriteLine($"Global exception handler caught: {exception.Message}");
            if (exception.InnerException != null)
            {
                Console.WriteLine($"Inner exception: {exception.InnerException.Message}");
            }
            Console.WriteLine($"Stack trace: {exception.StackTrace}");
        }
        
        // Return empty array for GET requests to assignments endpoint
        if (context.Request.Path.StartsWithSegments("/api/Assignments") && 
            context.Request.Method == "GET")
        {
            await context.Response.WriteAsync("[]");
        }
        else
        {
            await context.Response.WriteAsync("{\"error\":\"An error occurred\"}");
        }
    });
});

// Enable Swagger in all environments for easier access
app.UseSwagger();
app.UseSwaggerUI(c =>
{
    c.SwaggerEndpoint("/swagger/v1/swagger.json", "Internship Portal API V1");
    c.RoutePrefix = "swagger";
});

app.UseAuthorization();

app.MapControllers();

// Add custom middleware to handle 404s for API routes (must be after routing)
app.Use(async (context, next) =>
{
    await next();
    
    // If response is 404 and it's an API route, return JSON instead of HTML
    if (context.Response.StatusCode == 404 && context.Request.Path.StartsWithSegments("/api"))
    {
        // Clear any existing response
        context.Response.Clear();
        context.Response.ContentType = "application/json";
        context.Response.StatusCode = 404;
        await context.Response.WriteAsync(
            System.Text.Json.JsonSerializer.Serialize(new
            {
                Success = false,
                Message = "API endpoint not found",
                Data = (object?)null
            })
        );
    }
});

app.Run();
