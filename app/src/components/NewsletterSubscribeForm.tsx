import React, { useState } from "react";

const NewsletterSubscribeForm = () => {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<null | "success" | "error">(null);
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const validateEmail = (email: string) => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setMessage("");

    if (!validateEmail(email)) {
      setStatus("error");
      setMessage("Please enter a valid email address.");
      return;
    }

    setIsLoading(true);
    try {
      // Simulate API call delay; replace with actual subscription API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      setStatus("success");
      setMessage("Thank you for subscribing!");
      setEmail("");
    } catch (error) {
      setStatus("error");
      setMessage("Subscription failed. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div>
      <h3 className="text-lg font-semibold font-title">
        Subscribe to our newsletter
      </h3>
      <form
        onSubmit={handleSubmit}
        className={`border p-2 border-light/20 [&_input]:placeholder-surface/80 [&_input]:w-full [&_input]:focus:outline-none flex items-center justify-between mt-4`}
      >
        <input
          type="text"
          name="name"
          placeholder="Enter your email address"
          required
          minLength={3}
          maxLength={30}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={isLoading}
          className="p-2"
        />

        <button
          type="submit"
          className="flex items-center gap-1 cursor-pointer px-4 py-2 duration-300 border bg-accent border-accent-dark hover:bg-accent-dark hover:text-white"
          disabled={isLoading}
        >
          {isLoading ? "Subscribing..." : "Subscribe"}
        </button>
      </form>
      <div className="py-2">
        {status === "error" && <p className="text-red-700">{message}</p>}
        {status === "success" && <p className="text-green-700">{message}</p>}
      </div>
    </div>
  );
};

export default NewsletterSubscribeForm;
