exports.adminMiddleWare = (req, res, next) => {
  if (req.user.userRole === "admin") {
    return next();
  }

  return res.status(403).json({
    success: false,
    message: "Admin access denied",
  });
};
