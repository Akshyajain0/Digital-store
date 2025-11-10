import React from "react";
import { Container } from "react-bootstrap";

const TermsConditions = () => {
  return (
    <Container className="my-5">
      <h2 className="mb-4">Terms and Conditions</h2>
      <p>
        Welcome to Digital Store. These terms and conditions outline the rules and regulations for the use of our website and services.
      </p>

      <h4>1. Acceptance of Terms</h4>
      <p>
        By accessing this website, we assume you accept these terms and conditions. Do not continue to use Digital Store if you do not agree with all of the terms stated on this page.
      </p>

      <h4>2. License</h4>
      <p>
        Unless otherwise stated, Digital Store owns the intellectual property rights for all material on this site. You may view and print pages for personal use but must not republish, sell, or reproduce any content without permission.
      </p>

      <h4>3. User Responsibilities</h4>
      <p>
        You agree not to use our website for any unlawful purpose. You must not upload viruses, spam, or engage in any fraudulent activity that harms the site or its users.
      </p>

      <h4>4. Payments & Refunds</h4>
      <p>
        All payments are processed securely. Refunds are subject to our Return Policy. Please contact customer support for issues related to transactions.
      </p>

      <h4>5. Modifications</h4>
      <p>
        We may revise these terms and conditions at any time. By using this website, you are expected to review this page regularly to stay informed.
      </p>

      <h4>6. Governing Law</h4>
      <p>
        These terms will be governed by and interpreted in accordance with the laws of India. Disputes arising will be subject to the jurisdiction of the courts of Jaipur, Rajasthan.
      </p>

      <p className="mt-4">
        For any questions or concerns, please contact us at: <strong>support@digitalstore.com</strong>
      </p>
    </Container>
  );
};

export default TermsConditions;
