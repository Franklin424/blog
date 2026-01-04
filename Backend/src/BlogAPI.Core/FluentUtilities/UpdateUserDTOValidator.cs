using FluentValidation;
using BlogAPI.Core.DTO.User;

namespace BlogAPI.Core.FluentUtilities
{
    public class UpdateUserDTOValidator : AbstractValidator<UpdateUserDTO>
    {
        public UpdateUserDTOValidator()
        {
            RuleFor(user => user.Id)
                .NotNull().WithMessage(FluentUtilities.PropertyNotNull)
                .NotEmpty().WithMessage(FluentUtilities.PropertyNotEmpty);

            RuleFor(user => user.Nom)
                .NotNull().WithMessage(FluentUtilities.PropertyNotNull)
                .NotEmpty().WithMessage(FluentUtilities.PropertyNotEmpty)
                .MaximumLength(50).WithMessage(FluentUtilities.PropertyMaximumLength50);

            RuleFor(user => user.Email)
                .NotNull().WithMessage(FluentUtilities.PropertyNotNull)
                .NotEmpty().WithMessage(FluentUtilities.PropertyNotEmpty)
                .EmailAddress().WithMessage(FluentUtilities.EmailAddress);

            // Password is optional for update, but if provided, it must meet complexity requirements
            RuleFor(user => user.MotDePasse)
                .MinimumLength(8).WithMessage(FluentUtilities.PropertyMinimumLength8)
                .MaximumLength(16).WithMessage(FluentUtilities.PropertyMaximumLength16)
                .Matches("[A-Z]").WithMessage(FluentUtilities.PasswordMustHaveUpperCase)
                .Matches("[a-z]").WithMessage(FluentUtilities.PasswordMustHaveLowerCase)
                .Matches("[0-9]").WithMessage(FluentUtilities.PasswordMustHaveDigit)
                .Matches(FluentUtilities.RegExSpecialChar).WithMessage(FluentUtilities.PasswordMustHaveSpecialChar)
                .When(user => !string.IsNullOrEmpty(user.MotDePasse)); // Apply rules only if password is provided
        }
    }
}