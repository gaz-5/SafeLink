namespace SafeLink.Models
{
    public class BlockedLink
    {
        public int id {  get; set; }
        public string Link { get; set; }
        public string? Reason {  get; set; }
        public string? OriginLink { get; set;  }

    }
}
