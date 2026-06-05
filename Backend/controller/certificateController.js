const Certificate = require("../model/certificate");

exports.createCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.create(req.body);
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.find().sort({ date: 1 });
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getSingleCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);
    res.json(certificate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

export const getCertificateByName = async (req, res) => {
  try {
    const certificate = await Certificate.findByName(req.params.recipientName);

    if (!certificate) {
      return res.status(404).json({ message: " This Name Certificate not found" });
    }

    res.json(certificate);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const updateCertificate = async (req, res) => {
  try {
    const { certificateId } = req.params;

    const certificate = await Certificate.findByIdAndUpdate(
      certificateId,
      { status },
      { new: true }
    );

    res.json(certificate);

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};


export const deleteCertificate = async (req, res) => {
  try {
    const certificate = await Certificate.findById(req.params.id);

    if (!certificate) return res.status(404).json({ message: "certificate not found" });

 
    await certificate.deleteOne();

    res.json({ message: "certificate deleteed" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};