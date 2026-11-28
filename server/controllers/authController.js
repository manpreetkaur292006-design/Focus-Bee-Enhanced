const jwt = require("jsonwebtoken");
const User = require("../models/User");
const AppError = require("../utils/AppError");
const asyncHandler = require("../middleware/asyncHandler");
const { signAccessToken, signRefreshToken } = require("../utils/tokens");

const publicUser = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  role: user.role,
  dailyGoalMinutes: user.dailyGoalMinutes,
});

// Issues a fresh token pair and remembers the refresh token (rotation).
const sendAuth = async (res, user, status = 200) => {
  const accessToken = signAccessToken(user);
  const refreshToken = signRefreshToken(user);

  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });

  res.status(status).json({
    success: true,
    data: { user: publicUser(user), accessToken, refreshToken },
  });
};

// POST /api/auth/register
const register = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    throw new AppError("Name, email and password are required", 400);
  }

  const exists = await User.findOne({ email: String(email).toLowerCase() });
  if (exists) throw new AppError("This email is already registered", 409);

  const user = await User.create({ name, email, password });
  await sendAuth(res, user, 201);
});

// POST /api/auth/login
const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    throw new AppError("Email and password are required", 400);
  }

  const user = await User.findOne({ email: String(email).toLowerCase() }).select(
    "+password"
  );
  if (!user || !(await user.comparePassword(String(password)))) {
    throw new AppError("Invalid email or password", 401);
  }

  await sendAuth(res, user);
});

// POST /api/auth/refresh
const refresh = asyncHandler(async (req, res) => {
  const { refreshToken } = req.body;
  if (!refreshToken) throw new AppError("Refresh token is required", 401);

  const decoded = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
  const user = await User.findById(decoded.id).select("+refreshToken");

  if (!user || user.refreshToken !== refreshToken) {
    throw new AppError("Refresh token is no longer valid", 401);
  }

  await sendAuth(res, user);
});

// POST /api/auth/logout
const logout = asyncHandler(async (req, res) => {
  req.user.refreshToken = null;
  await req.user.save({ validateBeforeSave: false });
  res.status(200).json({ success: true, message: "Logged out" });
});

// GET /api/auth/me
const me = asyncHandler(async (req, res) => {
  res.status(200).json({ success: true, data: { user: publicUser(req.user) } });
});

// PUT /api/auth/goal
const updateGoal = asyncHandler(async (req, res) => {
  const minutes = Number(req.body.dailyGoalMinutes);
  if (!Number.isFinite(minutes)) {
    throw new AppError("dailyGoalMinutes must be a number", 400);
  }

  req.user.dailyGoalMinutes = minutes;
  await req.user.save({ validateBeforeSave: true });

  res.status(200).json({ success: true, data: { user: publicUser(req.user) } });
});

module.exports = { register, login, refresh, logout, me, updateGoal };
