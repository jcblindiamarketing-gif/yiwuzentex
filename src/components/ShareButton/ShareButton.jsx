"use client";
import React, { useEffect, useState } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaWhatsapp,
  FaLinkedinIn,
  FaEnvelope,
  FaLink,
} from "react-icons/fa";

const ShareButton = ({ title }) => {
  // window only exists in the browser, so the page URL is read after the page loads.
  // This lets the server render the full blog page instead of failing.
  const [url, setUrl] = useState("");

  useEffect(() => {
    setUrl(window.location.href);
  }, []);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title || "");

  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    whatsapp: `https://wa.me/?text=${encodedTitle}%20${encodedUrl}`,
    linkedin: `https://www.linkedin.com/shareArticle?mini=true&url=${encodedUrl}&title=${encodedTitle}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedUrl}`,
  };

  const openShare = (shareUrl) => {
    window.open(shareUrl, "_blank", "noopener,noreferrer");
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(url).then(() => {
      alert("Link copied to clipboard!");
    });
  };

  return (
    <div className="flex space-x-4 mt-6">
      {/* Facebook */}
      <button
        type="button"
        aria-label="Share on Facebook"
        className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 cursor-pointer"
        onClick={() => openShare(shareUrls.facebook)}
      >
        <FaFacebookF className="text-xl" />
      </button>

      {/* Twitter */}
      <button
        type="button"
        aria-label="Share on Twitter"
        className="p-3 bg-blue-400 text-white rounded-full hover:bg-blue-500 cursor-pointer"
        onClick={() => openShare(shareUrls.twitter)}
      >
        <FaTwitter className="text-xl" />
      </button>

      {/* WhatsApp */}
      <button
        type="button"
        aria-label="Share on WhatsApp"
        className="p-3 bg-green-500 text-white rounded-full hover:bg-green-600 cursor-pointer"
        onClick={() => openShare(shareUrls.whatsapp)}
      >
        <FaWhatsapp className="text-xl" />
      </button>

      {/* LinkedIn */}
      <button
        type="button"
        aria-label="Share on LinkedIn"
        className="p-3 bg-blue-700 text-white rounded-full hover:bg-blue-800 cursor-pointer"
        onClick={() => openShare(shareUrls.linkedin)}
      >
        <FaLinkedinIn className="text-xl" />
      </button>

      {/* Email */}
      <button
        type="button"
        aria-label="Share by email"
        className="p-3 bg-gray-500 text-white rounded-full hover:bg-gray-600 cursor-pointer"
        onClick={() => (window.location.href = shareUrls.email)}
      >
        <FaEnvelope className="text-xl" />
      </button>

      {/* Copy Link */}
      <button
        type="button"
        aria-label="Copy link"
        className="p-3 bg-gray-700 text-white rounded-full hover:bg-gray-800 cursor-pointer"
        onClick={handleCopyLink}
      >
        <FaLink className="text-xl" />
      </button>
    </div>
  );
};

export default ShareButton;