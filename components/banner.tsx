"use client";
import { z } from "zod";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactSchema, contactFormValues } from "@/lib/schemas/contactSchema";

import React from "react";
import "./banner.scss";

export default function Banner() {
  const defaultValues: contactFormValues = {
    name: "",
    phone: "",
    interestedIn: "",
    email: "",
  };

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm<contactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues, // <-- Use for initial load
  });

  const selectedVilla = watch("interestedIn");
  const [isSubmitted, setIsSubmitted] = useState(false);
  useEffect(() => {
    if (!isSubmitted) return;

    const timer = setTimeout(() => {
      setIsSubmitted(false);
    }, 2000); // Disappears after 5 seconds (5000ms)

    return () => clearTimeout(timer); // Cleanup timer on unmount or re-submit
    setIsSubmitted(true);
  }, [isSubmitted]);
  const onSubmit = async (data: contactFormValues) => {
    // Replace with your API call or email service
    console.log("Valid form data:", data);
    //await new Promise((resolve) => setTimeout(resolve, 1000));
    setIsSubmitted(true);
    console.log("isSubmitted: " + isSubmitted);
    reset(defaultValues);
  };

  return (
    <section className="banner_section">
      <img src="/assets/hero.png" alt="Banner" className="banner_img" />

      <div className="banner_overlay"></div>

      <div className="banner_container_left">
        <div className="banner_left_content">
          <h1 className="banner_title">
            2, 3 &amp; 4 BHK Duplex Villas
            <br />
            in Palayamkottai Tirunelveli
          </h1>

          <p className="banner_description">
            John Smart City &ndash; Mount Dale is John Buildwell&apos;s 25th
            project: six duplex villa types from 1,067 to 2,781 sq.ft, with a
            club house, swimming pool, gym and more
          </p>

          <ul className="banner_features">
            <li>6 villa types</li>
            <li>1,067 to 2,781 sq.ft built-up area</li>
            <li>Club house with swimming pool</li>
            <li>25th project by John Buildwell, since 2007</li>
          </ul>

          <button type="button" className="banner_cta_btn">
            Get Price &amp; Brochure
          </button>
        </div>
      </div>
      <div className="banner_container_right">
        <div className="banner_right_content">
          <p className="banner_rera">
            JB Smart City - RERA - TN/26/Layout/3947/2024 | Verify at{" "}
            <a
              href="https://rera.tn.gov.in"
              target="_blank"
              rel="noopener noreferrer"
            >
              rera.tn.gov.in
            </a>
          </p>
          <div className="banner_contact_form">
            <form
              name="contact_form"
              onSubmit={handleSubmit(onSubmit, (errors) =>
                console.log("Validation failed:", errors),
              )}
              noValidate
            >
              <div className="form_grid">
                <div className="input_group">
                  <input type="text" {...register("name")} placeholder="Name" />
                  {errors.name && (
                    <p className="error">{errors.name.message}</p>
                  )}
                </div>
                <div className="input_group">
                  <input
                    type="tel"
                    {...register("phone")}
                    placeholder="Phone"
                  />
                  {errors.phone && (
                    <p className="error">{errors.phone.message}</p>
                  )}
                </div>
                <div className="input_group">
                  <select
                    {...register("interestedIn")}
                    className={!selectedVilla ? "placeholder_select" : ""}
                  >
                    <option value="" disabled hidden>
                      Interested In
                    </option>
                    <option value="2BHK">2 BHK Villa</option>
                    <option value="3BHK">3 BHK Villa</option>
                    <option value="4BHK">4 BHK Villa</option>
                  </select>
                  {errors.interestedIn && (
                    <p className="error">{errors.interestedIn.message}</p>
                  )}
                </div>
                <div className="input_group">
                  <input
                    type="email"
                    {...register("email")}
                    placeholder="Email"
                  />
                  {errors.email && (
                    <p className="error">{errors.email.message}</p>
                  )}
                </div>
              </div>

              <div className="form_footer">
                <div className="form_footer_text">
                  <h3>Get Price & Brochure</h3>
                  <p>
                    By submitting, you agree to be contacted by John Buildwell
                    about John Smart City – Mount Dale. Privacy Policy
                  </p>
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="form_submit_btn"
                >
                  Enquire Now
                </button>
              </div>

              {isSubmitted && (
                <p className="success_message">
                  Thank you! Your enquiry has been submitted.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
