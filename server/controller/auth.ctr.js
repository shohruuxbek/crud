const { read_file, write_file } = require("../utils/file-manager");
const { v4 } = require("uuid");
const bcryptjs = require("bcryptjs");
const jwt = require("jsonwebtoken");

const registor = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const auths = read_file("auth.json");

    const foundeddUser = auths.find((user) => user.email === email);

    if (foundeddUser) {
      return res.status(401).json({
        message: "User already exists",
      });
    }

    const hashPassword = await bcryptjs.hash(password, 12);

    auths.push({
      id: v4(),
      username,
      email,
      role: "user",
      password: hashPassword,
    });

    write_file("auth.json", auths);
    res.status(201).json({
      message: "Registered",
    });
  } catch (error) {
    console.log(error.message);
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const auths = read_file("auth.json");

    const foundeddUser = auths.find((user) => user.email === email);

    if (!foundeddUser) {
      return res.status(401).json({
        message: "User not found",
      });
    }

    const decode = await bcryptjs.compare(password, foundeddUser.password);

    if (decode) {
      const payload = {
        id: foundeddUser.id,
        email: foundeddUser.email,
        role: foundeddUser.role,
      };
      const token = jwt.sign(payload, process.env.SECRET_KEY, {
        expiresIn: "10h",
        
      });

      res.status(200).json({
        message: "Success",
        token,
      });
    } else {
      return res.status(401).json({
        message: "Invalid password",
      });
    }
  } catch (error) {
    console.log(error.message);
  }
};

const addAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const auths = read_file("auth.json");

    const foundeddUser = auths.find((user) => user.email === email);

    if (!foundeddUser) {
      return res.status(401).json({
        message: "Admin already exists",
      });
    }

    const hashPassword = await bcryptjs.hash(password, 12);

    auths.push({
      id: v4(),
      username,
      email,
      role: "admin",
      password: hashPassword,
    });

    write_file("auth.json", auths);
    res.status(201).json({
      message: "Added new admin",
    });
  } catch (error) {
    console.log(error.message);
  }
};

const makeSuperAdmin = async (req, res) => {
  try {
    const { email } = req.body;

    const auths = read_file("auth.json");

    const foundUser = auths.find((u) => u.email === email);

    if (!foundUser) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    if (foundUser.role === "superadmin") {
      return res.status(400).json({
        message: "User is already a superadmin",
      });
    }

    auths.forEach((u) => {
      if (u.email === email) {
        u.role = "superadmin";
      }
    });

    write_file("auth.json", auths);

    res.status(200).json({
      message: "User promoted to superadmin",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  registor,
  login,
  addAdmin,
  makeSuperAdmin,
};
