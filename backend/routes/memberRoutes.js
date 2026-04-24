const express = require("express");
const upload = require("../middleware/upload");
const {
  getMembers,
  getMemberById,
  createMember,
  updateMember,
  deleteMember,
} = require("../controllers/memberController");

const router = express.Router();

router.get("/", getMembers);
router.get("/:id", getMemberById);
router.post("/", upload.single("avatar"), createMember);
router.put("/:id", upload.single("avatar"), updateMember);
router.delete("/:id", deleteMember);

module.exports = router;
