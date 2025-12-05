using System;

namespace InternshipPortal.API.Models
{
    public class Certificate
    {
        public int CertificateID { get; set; }
        public int AssignmentID { get; set; }
        public int StudentID { get; set; }
        public int CompanyID { get; set; }
        public string StudentName { get; set; }
        public string CompanyName { get; set; }
        public DateTime IssueDate { get; set; }
        public string Duration { get; set; }
        public string SkillsAcquired { get; set; }
        public string ProjectDescription { get; set; }
        public bool IsVerified { get; set; }
    }
}

