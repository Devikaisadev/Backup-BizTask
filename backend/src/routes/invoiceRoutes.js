import express from 'express';
import {
  createInvoice,
  deleteInvoice,
  downloadInvoicePdf,
  exportInvoices,
  getInvoice,
  listInvoices,
  listInvoicePayments,
  queueInvoiceReminder,
  recordInvoicePayment,
  deleteInvoicePayment,
  updateInvoice,
  updateInvoicePayment,
  updateInvoiceStatus,
} from '../controllers/invoiceController.js';
import { verifyToken } from '../middleware/authMiddleware.js';

const router = express.Router();
router.use(verifyToken);
router.get('/', listInvoices);
router.post('/', createInvoice);
router.get('/export', exportInvoices);
router.get('/:id', getInvoice);
router.get('/:id/pdf', downloadInvoicePdf);
router.put('/:id', updateInvoice);
router.patch('/:id/status', updateInvoiceStatus);
router.post('/:id/reminders', queueInvoiceReminder);
router.get('/:id/payments', listInvoicePayments);
router.post('/:id/payments', recordInvoicePayment);
router.put('/:id/payments/:paymentId', updateInvoicePayment);
router.delete('/:id/payments/:paymentId', deleteInvoicePayment);
router.delete('/:id', deleteInvoice);
export default router;
