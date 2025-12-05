using System;

namespace InternshipPortal.API.Models
{
    public class Company
    {
        public int CompanyID { get; set; }
        public int? UserID { get; set; }
        public string Name { get; set; }
        public string Area { get; set; }
        public string Technologies { get; set; }
        public int MaxInternships { get; set; }
        public int CurrentInternships { get; set; }
        public int ManagerID { get; set; }
        public string ManagerName { get; set; }
        public string ManagerEmail { get; set; }
        public bool IsActive { get; set; }
        public DateTime CreatedDate { get; set; }
    }
}

