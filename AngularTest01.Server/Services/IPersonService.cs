using AngularTest01.Server.Models.DTOs;

namespace AngularTest01.Server.Services;

public interface IPersonService
{
    int Add(PersonRequest request);
    IEnumerable<PersonListItem> GetAll();
}
