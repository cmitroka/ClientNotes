using System.ComponentModel.DataAnnotations;

public record CreateNoteDto(
    [Required]
    [MaxLength(4000)]
    string Body);