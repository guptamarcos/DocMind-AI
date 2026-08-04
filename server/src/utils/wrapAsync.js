function wrapAsync(fn) {
  return function (req, res, next) {
    fn(req, res, next).catch((err) => {
      console.log("wrapasync",err);
      next(err);
    });
  };
}

export default wrapAsync;
