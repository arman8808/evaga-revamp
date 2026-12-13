'use client';
import { useState } from "react";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { useRouter, useSearchParams } from "next/navigation";
import {
  TextField,
  Select,
  MenuItem,
  Button,
  FormControl,
  InputLabel,
} from "@mui/material";
import { ExpandMore } from "@mui/icons-material";
import useServices from "../hooks/useServices";
import commonApis from "../services/commonApis";
import { toast } from "react-toastify";
import { generateMonthOptions } from "../utils/generateMonthOptions";

const serif = { fontFamily: "var(--font-cormorant), 'Cormorant', Georgia, serif" };

const fieldSx = {
  borderRadius: "8px",
  backgroundColor: "#FFFFFF",
  "& .MuiOutlinedInput-notchedOutline": { borderColor: "var(--eev-line)" },
  "&:hover .MuiOutlinedInput-notchedOutline": { borderColor: "var(--eev-forest)" },
  "&.Mui-focused .MuiOutlinedInput-notchedOutline": { borderColor: "var(--eev-forest)", borderWidth: "1.5px" },
};

const labelSx = { color: "var(--eev-muted)", "&.Mui-focused": { color: "var(--eev-forest)" } };

const BookingForm = ({ defaultCategory = null, defaultLocation = "", defaultEventType = "", inline = false }) => {
  const searchParams = useSearchParams();
  const category = defaultCategory || (searchParams ? searchParams.get("category") : null);
  const sku = searchParams ? searchParams.get("sku") : null;
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      sku: sku || "",
      eventType: defaultEventType || "",
      eventLocation: defaultLocation || "",
      eventMonth: "",
    },
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const bookingCtaApi = useServices(commonApis.bookingCta);

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      let token = "";
      if (window.grecaptcha && window.grecaptcha.enterprise) {
        try {
          token = await new Promise((resolve, reject) => {
            window.grecaptcha.enterprise.ready(() => {
              window.grecaptcha.enterprise
                .execute("6LcrQCotAAAAADGcQBjFWlPjW7X22_thFG4YdbJt", { action: "submit_booking" })
                .then(resolve)
                .catch(reject);
            });
          });
        } catch (e) {
          console.error("reCAPTCHA Enterprise execution failed:", e);
        }
      }

      if (!token) {
        toast.error("reCAPTCHA verification failed. Please try again.");
        setLoading(false);
        return;
      }

      const formdata = new FormData();
      formdata.append("name", data.name);
      formdata.append("phone", data.phone);
      formdata.append("email", data.email);
      formdata.append("eventType", data.eventType);
      formdata.append("eventLocation", data.eventLocation);
      formdata.append("eventMonth", data.eventMonth);
      formdata.append("pageCatgeory", category ?? "");
      formdata.append("gRecaptchaResponse", token);
      if (data.sku) formdata.append("sku", data.sku);

      const storedUtms = sessionStorage.getItem("utmParams");
      const utmParams = storedUtms
        ? JSON.parse(storedUtms)
        : { utm_source: null, utm_medium: null, utm_campaign: null, utm_term: null, utm_content: null };

      const response = await bookingCtaApi.callApi(formdata);

      const leadSquaredPayload = [
        { Attribute: "FirstName", Value: data.name },
        { Attribute: "EmailAddress", Value: data.email },
        { Attribute: "Phone", Value: data.phone },
        { Attribute: "mx_Event_Type", Value: data.eventType },
        { Attribute: "mx_event_location", Value: data.eventLocation },
        { Attribute: "mx_Event_Month", Value: data.eventMonth },
        { Attribute: "Source", Value: "Website" },
        { Attribute: "mx_UTM_Source", Value: utmParams.utm_source || "" },
        { Attribute: "mx_UTM_Campaign", Value: utmParams.utm_campaign || "" },
        { Attribute: "mx_UTM_Medium", Value: utmParams.utm_medium || "" },
      ];

      const leadSquaredResponse = await fetch(
        "https://api-in21.leadsquared.com/v2/LeadManagement.svc/Lead.Capture",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-LSQ-AccessKey": "u$r1fbb549aa49dc319b4fbb20a9bd43cb3",
            "x-LSQ-SecretKey": "24554c552dac6a85f4fb1944016f9ee2a9f21d42",
          },
          body: JSON.stringify(leadSquaredPayload),
        }
      );

      if (!leadSquaredResponse.ok) throw new Error("LeadSquared API failed");

      const webhookPayload = {
        ...data,
        interestedDate: data?.eventMonth,
        submittedAt: new Date().toISOString(),
        device: navigator.userAgent,
        utm_params: utmParams,
      };

      const makeResponse = await fetch(
        "https://hook.us2.make.com/kuo3ufmp7udaos5gcsk7fvnvcgyw2b3k",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(webhookPayload),
        }
      );

      if (!makeResponse.ok) throw new Error("Make webhook failed");

      if (response.success) router.push("/thank-you");
    } catch (error) {
      console.error("Error:", error);
      toast.error(error?.message || "Submission failed");
    } finally {
      setLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.08 } },
  };
  const itemVariants = { hidden: { y: 16, opacity: 0 }, visible: { y: 0, opacity: 1 } };

  return (
    <div className={inline ? "" : "min-h-screen bg-[var(--eev-ivory)] py-16 px-4 sm:px-6 lg:px-8"}>
      {/* Page header — full-width on the form page, hidden when inline */}
      {!inline && (
        <div className="text-center mb-10">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--eev-gold)] mb-3">Premium Celebration Planning</p>
          <h1 className="text-4xl md:text-5xl text-[var(--eev-ink)] mb-3" style={serif}>
            Plan Your Celebration
          </h1>
          <p className="text-[var(--eev-muted)] text-sm max-w-md mx-auto leading-relaxed">
            Share a few details and our expert team will reach out to craft an unforgettable experience.
          </p>
        </div>
      )}

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-lg mx-auto bg-white rounded-2xl shadow-sm border border-[var(--eev-line)] p-8 md:p-10"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {sku && <input type="hidden" {...register("sku")} />}

          {/* Full Name */}
          <motion.div variants={itemVariants}>
            <TextField
              fullWidth
              label="Full Name"
              variant="outlined"
              {...register("name", { required: "Name is required" })}
              error={!!errors.name}
              helperText={errors.name?.message}
              InputLabelProps={{ sx: labelSx }}
              InputProps={{ sx: fieldSx }}
            />
          </motion.div>

          {/* Phone + Email */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <TextField
              fullWidth
              label="Phone Number"
              variant="outlined"
              {...register("phone", {
                required: "Phone is required",
                pattern: {
                  value: /^[+]?[(]?[0-9]{3}[)]?[-\s.]?[0-9]{3}[-\s.]?[0-9]{4,6}$/,
                  message: "Invalid phone number",
                },
              })}
              error={!!errors.phone}
              helperText={errors.phone?.message}
              InputLabelProps={{ sx: labelSx }}
              InputProps={{ sx: fieldSx }}
            />
            <TextField
              fullWidth
              label="Email Address"
              variant="outlined"
              type="email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: "Invalid email address",
                },
              })}
              error={!!errors.email}
              helperText={errors.email?.message}
              InputLabelProps={{ sx: labelSx }}
              InputProps={{ sx: fieldSx }}
            />
          </motion.div>

          {/* Event Type */}
          <motion.div variants={itemVariants}>
            <FormControl fullWidth>
              <InputLabel id="event-type-label" sx={labelSx}>Event Type</InputLabel>
              <Select
                labelId="event-type-label"
                label="Event Type"
                variant="outlined"
                {...register("eventType", { required: "Event type is required" })}
                error={!!errors.eventType}
                IconComponent={ExpandMore}
                sx={fieldSx}
              >
                <MenuItem value="Baby Shower">Baby Shower</MenuItem>
                <MenuItem value="Naming Ceremony">Naming Ceremony</MenuItem>
                <MenuItem value="Annaprashan / First Feeding">Annaprashan / First Feeding</MenuItem>
                <MenuItem value="First Birthday">First Birthday</MenuItem>
                <MenuItem value="Kids Birthday">Kids Birthday</MenuItem>
                <MenuItem value="Milestone Birthday">Milestone Birthday</MenuItem>
                <MenuItem value="Adult Birthday">Adult Birthday</MenuItem>
                <MenuItem value="Housewarming">Housewarming</MenuItem>
                <MenuItem value="Engagement">Engagement</MenuItem>
                <MenuItem value="Wedding">Wedding</MenuItem>
                <MenuItem value="Wedding Anniversary">Wedding Anniversary</MenuItem>
                <MenuItem value="Vow Renewal">Vow Renewal</MenuItem>
                <MenuItem value="Baptism / Holy Communion">Baptism / Holy Communion</MenuItem>
                <MenuItem value="Half Saree Ceremony">Half Saree Ceremony</MenuItem>
                <MenuItem value="Cultural Milestone">Cultural Milestone</MenuItem>
                <MenuItem value="Others">Others</MenuItem>
              </Select>
            </FormControl>
          </motion.div>

          {/* Event Location */}
          <motion.div variants={itemVariants}>
            <FormControl fullWidth>
              <InputLabel id="event-location-label" sx={labelSx}>Event Location</InputLabel>
              <Select
                labelId="event-location-label"
                label="Event Location"
                variant="outlined"
                {...register("eventLocation", { required: "Event Location is required" })}
                error={!!errors.eventLocation}
                IconComponent={ExpandMore}
                sx={fieldSx}
              >
                <MenuItem value="Bangalore">Bangalore</MenuItem>
                <MenuItem value="Hyderabad" disabled>
                  Hyderabad <span className="text-gray-400 text-xs ml-2">(coming soon)</span>
                </MenuItem>
                <MenuItem value="Delhi" disabled>
                  Delhi <span className="text-gray-400 text-xs ml-2">(coming soon)</span>
                </MenuItem>
                <MenuItem value="Mumbai" disabled>
                  Mumbai <span className="text-gray-400 text-xs ml-2">(coming soon)</span>
                </MenuItem>
              </Select>
            </FormControl>
          </motion.div>

          {/* Event Month */}
          <motion.div variants={itemVariants}>
            <FormControl fullWidth>
              <InputLabel id="event-month-label" sx={labelSx}>Event Month</InputLabel>
              <Select
                labelId="event-month-label"
                label="Event Month"
                variant="outlined"
                {...register("eventMonth", { required: "Event Month is required" })}
                error={!!errors.eventMonth}
                IconComponent={ExpandMore}
                sx={fieldSx}
              >
                {generateMonthOptions()}
              </Select>
            </FormControl>
          </motion.div>

          {/* Submit */}
          <motion.div variants={itemVariants} whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
            <Button
              fullWidth
              type="submit"
              variant="contained"
              disabled={loading}
              sx={{
                py: 1.75,
                borderRadius: "8px",
                background: "var(--eev-forest)",
                fontSize: "0.8rem",
                fontWeight: 600,
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                color: "var(--eev-ivory)",
                boxShadow: "none",
                "&:hover": !loading ? { background: "#2D3A23", boxShadow: "none" } : {},
                "&.Mui-disabled": { background: "var(--eev-muted)", color: "var(--eev-ivory)", opacity: 0.6 },
              }}
            >
              {loading ? "Submitting…" : "Schedule Your Celebration"}
            </Button>
          </motion.div>

          <p className="text-center text-[11px] text-[var(--eev-muted)] pt-1">
            By submitting, you agree to our{" "}
            <a href="/privacy-policy" className="underline hover:text-[var(--eev-forest)]">Privacy Policy</a>.
          </p>
        </form>
      </motion.div>
    </div>
  );
};

export async function getServerSideProps() {
  return { props: {} };
}

export default BookingForm;
