using Asp.Versioning;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

[ApiController]
[ApiVersion("2.0")]
[Route("api/v{version:apiVersion}/clients")]
public class ClientsV2Controller(AppDbContext db) : ControllerBase
{
    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ClientListItemDto>>> GetClients(CancellationToken ct)
    {
        var clients = await db.Clients
            .AsNoTracking()
            .Select(c => new ClientListItemDto(c.Id, c.Name, c.Notes.Count))
            .ToListAsync(ct);

        return Ok(clients);
    }
}