using System;

namespace InternshipPortal.API.Models
{
    public class Assignment
    {
        public int AssignmentID { get; set; }
        public int StudentID { get; set; }
        public int CompanyID { get; set; }
        public string StudentName { get; set; }
        public string CompanyName { get; set; }
        public DateTime? AssignedDate { get; set; }
        public DateTime? StartDate { get; set; }
        public DateTime? EndDate { get; set; }
        public int Status { get; set; } // 1=Assigned, 2=In Progress, 3=Completed, 4=Left
        public int Progress { get; set; }
        public bool CertificateIssued { get; set; }
    }
}

