namespace BlogAPI.Core.FluentUtilities
{
    public class FluentUtilities
    {
        #region Default Property
        public static string PropertyNotNull = "{PropertyName} must not be null";
        public static string PropertyNotEmpty = "{PropertyName} must not be empty";
        public static string PropertyMustBeValid = "{PropertyName} must be valid";
        public static string PropertyMinimumLength3 = "{PropertyName} must not be less than 3 characters";
        public static string PropertyMinimumLength8 = "{PropertyName} must not be less than 8 characters";
        public static string PropertyMaximumLength8 = "{PropertyName} must not exceed 8 characters";
        public static string PropertyMaximumLength16 = "{PropertyName} must not exceed 16 characters";
        public static string PropertyMaximumLength30 = "{PropertyName} must not exceed 30 characters";
        public static string PropertyMaximumLength50 = "{PropertyName} must not exceed 50 characters";
        public static string PropertyMaximumLength100 = "{PropertyName} must not exceed 100 characters";
        public static string PropertyMaximumLength200 = "{PropertyName} must not exceed 200 characters";
        public static string PropertyMaximumLength300 = "{PropertyName} must not exceed 300 characters";
        public static string PropertyMaximumLength500 = "{PropertyName} must not exceed 500 characters";

        #endregion

        #region Password Property
        public static string PasswordMustHaveUpperCase = "{PropertyName} must contain at least one uppercase letter";
        public static string PasswordMustHaveLowerCase = "{PropertyName} must contain at least one lowercase letter";
        public static string PasswordMustHaveDigit = "{PropertyName} must contain at least one digit";
        public static string PasswordMustHaveSpecialChar = "{PropertyName} must contain at least one special character (!? *.)";
        public static string PasswordDoNotMatch = "Your passwords don't match";
        #endregion

        #region Email Property
        public static string EmailAddress = "{PropertyName} must be a valid email address";
        public static string EmailAreNotAllowedBecauseDomain = "{PropertyName} does not belong to a valid domain";
        #endregion

        #region Phone Property
        public static string PhoneMatches = "{PropertyName} must be a valid contact";
        #endregion

        #region team Property
        public static string TeamName = "Le nom du groupe est requis.";
        #endregion 

        #region FluentAPI RegEx
        public static string RegExPhone = @"(6|2)(2|3|[5-9])[0-9]{7}";
        public static string RegExEmailDomain = @"( |^)[^ ]*@(ime-school.com|secelgroup.com|gmail.com|yahoo.fr|webmail.com|proton.me)( |$)";
        public static string RegExSpecialChar = @"[!@#$%^&*()_+\-=\[{\]};:<>|./?,]";
        #endregion

    }
}
