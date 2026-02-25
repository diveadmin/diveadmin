import { describe, it, expect, vi, beforeEach } from "vitest";

// Mock html2pdf.js
vi.mock("html2pdf.js", () => ({
  default: () => ({
    set: () => ({
      from: () => ({
        save: vi.fn(),
      }),
    }),
  }),
}));

import { generateInvoicePDF, printInvoice, InvoiceData } from "@/utils/invoiceGenerator";

const sampleInvoice: InvoiceData = {
  invoiceNumber: "INV-TEST123",
  dateCreated: "2026-02-25",
  diver: "Alex Lee",
  course: "Open Water Certification",
  coursePrice: 499,
  accommodation: "Budget Dorm",
  accommodationPrice: 75,
  checkIn: "2026-03-01",
  checkOut: "2026-03-04",
  totalAmount: 574,
  paymentStatus: "paid",
  notes: "Test booking",
};

describe("invoiceGenerator", () => {
  describe("generateInvoicePDF", () => {
    it("calls html2pdf and generates a PDF without throwing", () => {
      expect(() => generateInvoicePDF(sampleInvoice)).not.toThrow();
    });

    it("handles invoices with no course", () => {
      const data: InvoiceData = {
        ...sampleInvoice,
        course: "No Course",
        coursePrice: 0,
        totalAmount: 75,
      };
      expect(() => generateInvoicePDF(data)).not.toThrow();
    });

    it("handles invoices with no accommodation", () => {
      const data: InvoiceData = {
        ...sampleInvoice,
        accommodation: "No Accommodation",
        accommodationPrice: 0,
        totalAmount: 499,
      };
      expect(() => generateInvoicePDF(data)).not.toThrow();
    });

    it("handles unpaid status", () => {
      const data: InvoiceData = { ...sampleInvoice, paymentStatus: "unpaid" };
      expect(() => generateInvoicePDF(data)).not.toThrow();
    });
  });

  describe("printInvoice", () => {
    beforeEach(() => {
      // Mock window.open
      vi.stubGlobal("open", vi.fn(() => ({
        document: {
          write: vi.fn(),
          close: vi.fn(),
        },
        focus: vi.fn(),
        print: vi.fn(),
      })));
    });

    it("opens a print window without throwing", () => {
      expect(() => printInvoice(sampleInvoice)).not.toThrow();
      expect(window.open).toHaveBeenCalledWith("", "", "width=800,height=600");
    });

    it("handles null window.open gracefully", () => {
      vi.stubGlobal("open", vi.fn(() => null));
      expect(() => printInvoice(sampleInvoice)).not.toThrow();
    });
  });
});
