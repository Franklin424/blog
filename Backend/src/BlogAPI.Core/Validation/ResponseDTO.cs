using System.Collections.Generic;

namespace SopecAPI.Core.DTO
{
    public class ResponseDTO
    {
        public ResponseDTO()
        {
            IsValid = true;
            Message = "";
            Data = "";
            ValidationMessages = new List<string>();
        }

        public bool IsValid { get; set; }

        public string Message { get; set; }

        public List<string> ValidationMessages { get; set; }

        public object Data { get; set; }
    }

    public class ResponseDTO<T> : ResponseDTO
    {
        public T? Result { get; set; }
    }
}
