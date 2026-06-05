import express from "express";
import {
 createCertificate,
 getCertificate,
 getSingleCertificate,
 updateCertificate,
 deleteCertificate,
 getCertificateByName
} from "../controller/certificateController";


const router = express.Router();
router.post("/", createCertificate);
router.get("/:recipientName", getCertificateByName)
router.get("/:get", getCertificate);
router.get("/:id", getSingleCertificate);
router.delete("/:id",  deleteCertificate);
router.put("/close/:id",  updateCertificate);


export default router;