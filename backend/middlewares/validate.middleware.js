import ApiError from "../utils/ApiError.js";

const validate = (schema, property = "body") => {
  return (req, res, next) => {
    const data = req[property];

    if (!data) {
      return next(new ApiError(400, "No data provided"));
    }

    const { error, value } = schema.validate(data, {
      abortEarly: false,
      allowUnknown: false,
      stripUnknown: true,
    });

    if (error) {
      return next(
        new ApiError(400, error.details.map((d) => d.message).join(", ")),
      );
    }

    if (property !== "query" && property !== "params") {
      req[property] = value;
    }
    next();
  };
};

export default validate;
