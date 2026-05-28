using AngularTest01.Server.Models.DTOs;
using AngularTest01.Server.Services;
using Microsoft.AspNetCore.Mvc;

namespace AngularTest01.Server.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PersonController : ControllerBase
{
    private readonly IPersonService _personService;

    public PersonController(IPersonService personService) => _personService = personService;

    [HttpGet]
    public IActionResult GetAll()
    {
        var list = _personService.GetAll();
        return Ok(ApiResponse<IEnumerable<PersonListItem>>.Ok(list, ""));
    }

    [HttpPost]
    public IActionResult Create([FromBody] PersonRequest request)
    {
        var id = _personService.Add(request);
        return Ok(ApiResponse<object>.Ok(new { id }));
    }
}
