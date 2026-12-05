using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[ApiVersion("1.0")]
[Route("api/v{version:apiVersion}/[controller]")]
public class ClientsController(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ClientDto>>> GetClients(CancellationToken ct)
    {
        var clients = await db.Clients
            .AsNoTracking()
            .Select(c => new ClientDto(c.Id, c.Name, c.Notes.Count))
            .ToListAsync(ct);

        return Ok(clients);
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<ClientDetailDto>> GetClient(int id, CancellationToken ct)
    {
    var client = await db.Clients
        .AsNoTracking()
        .Where(c => c.Id == id)
        .Select(c => new
        {
            c.Id,
            c.Name,
            Notes = c.Notes
                .Select(n => new NoteDto(n.Id, n.Body, n.CreatedAt))
                .ToList()
        })
        .FirstOrDefaultAsync(ct);
    if (client is null)
        return NotFound();
    var notes = client.Notes
        .OrderByDescending(n => n.CreatedAt)
        .ToList();
    return Ok(new ClientDetailDto(client.Id, client.Name, notes));
    }

    [HttpPost("{clientId:int}/notes")]
    public async Task<ActionResult<NoteDto>> CreateNote(
        int clientId,
        [FromBody] CreateNoteDto dto,
        CancellationToken ct)
    {
        var exists = await db.Clients.AnyAsync(c => c.Id == clientId, ct);
        if (!exists)
            return NotFound();

        var note = new Note
        {
            ClientId = clientId,
            Body = dto.Body,
            CreatedAt = DateTimeOffset.UtcNow
        };

        db.Notes.Add(note);
        await db.SaveChangesAsync(ct);

        var result = new NoteDto(note.Id, note.Body, note.CreatedAt);
        return CreatedAtAction(nameof(GetClient), new { id = clientId, version = "1.0" }, result);
    }
}