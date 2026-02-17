import express from "express";
import * as pageController from "../controller/pageController.js";

const router = express.Router();

// ✅ Language switch
router.get("/setlang/:lang", (req, res) => {
  const { lang } = req.params;

  if (!["en", "tr"].includes(lang)) {
    return res.redirect("back");
  }

  res.cookie("lang", lang, {
    maxAge: 1000 * 60 * 60 * 24 * 365, // 1 yıl
    httpOnly: true,
  });

  return res.redirect("back");
});

router.route("/").get(pageController.getIndexPage);
router.route("/contact").get(pageController.getContactPage);
router.route("/about").get(pageController.getAboutPage);
router.route("/businessline").get(pageController.getBusinessPage);
router.route("/engineering").get(pageController.getEngineeringPage);
router.route("/project").get(pageController.getProjectPage);
router.route("/mechanical").get(pageController.getMechanicalPage);
router.route("/process").get(pageController.getProcessPage);
router.route("/presidents-message").get(pageController.getPresidentsMessagePage);
router.route("/ethics-policy").get(pageController.getEthicsPolicyPage);
router.route("/human-rights-policy").get(pageController.getHumanRightsPolicyPage);
router.route("/hse-policy").get(pageController.getHsePolicyPage);
router.route("/quality-policy").get(pageController.getQualityPolicyPage);
router
  .route("/quality-management-approach")
  .get(pageController.getQualityManagementApproachPage);

router.route("/contact").post(pageController.sendMail);

export default router;
