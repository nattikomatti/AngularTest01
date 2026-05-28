using AngularTest01.Server.Models;
using AngularTest01.Server.Models.DTOs;

namespace AngularTest01.Server.Services;

public class PersonService : IPersonService
{
    private readonly List<Person> _store = [];
    private int _nextId = 1;

    public int Add(PersonRequest request)
    {
        var person = new Person
        {
            Id         = _nextId++,
            FirstName  = request.FirstName,
            LastName   = request.LastName,
            Email      = request.Email,
            Phone      = request.Phone,
            Profile    = request.Profile,
            BirthDay   = request.BirthDay,
            Occupation = request.Occupation,
            Sex        = request.Sex
        };
        _store.Add(person);
        return person.Id;
    }

    public IEnumerable<PersonListItem> GetAll() =>
        _store.Select(p => new PersonListItem
        {
            Id         = p.Id,
            FirstName  = p.FirstName,
            LastName   = p.LastName,
            Email      = p.Email,
            Phone      = p.Phone,
            BirthDay   = p.BirthDay,
            Occupation = p.Occupation,
            Sex        = p.Sex
        });
}
