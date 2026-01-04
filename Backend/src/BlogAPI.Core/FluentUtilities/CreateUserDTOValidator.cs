using FluentValidation;
using BlogAPI.Core.DTO.User;

namespace BlogAPI.Core.FluentUtilities
{
    public class CreateUserDTOValidator : AbstractValidator<CreateUserDTO>
    {
        public CreateUserDTOValidator()
        {
            RuleFor(user => user.Nom)
                .NotNull().WithMessage(FluentUtilities.PropertyNotNull)
                .NotEmpty().WithMessage(FluentUtilities.PropertyNotEmpty)
                .MaximumLength(50).WithMessage(FluentUtilities.PropertyMaximumLength50);

            RuleFor(user => user.Email)
                .NotNull().WithMessage(FluentUtilities.PropertyNotNull)
                .NotEmpty().WithMessage(FluentUtilities.PropertyNotEmpty)
                .EmailAddress().WithMessage(FluentUtilities.EmailAddress);

            RuleFor(user => user.MotDePasse)
                .NotNull().WithMessage(FluentUtilities.PropertyNotNull)
                .NotEmpty().WithMessage(FluentUtilities.PropertyNotEmpty)
                .MinimumLength(8).WithMessage(FluentUtilities.PropertyMinimumLength8)
                .MaximumLength(16).WithMessage(FluentUtilities.PropertyMaximumLength16)
                .Matches("[A-Z]").WithMessage(FluentUtilities.PasswordMustHaveUpperCase)
                .Matches("[a-z]").WithMessage(FluentUtilities.PasswordMustHaveLowerCase)
                .Matches("[0-9]").WithMessage(FluentUtilities.PasswordMustHaveDigit)
                .Matches(FluentUtilities.RegExSpecialChar).WithMessage(FluentUtilities.PasswordMustHaveSpecialChar);
        }
    }
}
