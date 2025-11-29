import React from "react";
import { Link } from "react-router-dom";

export default function Contact(props) {
  const listing = props.listing;
  const [landlord, setLandlord] = React.useState(null);
  const [message, setMessage] = React.useState("");

  React.useEffect(() => {
    const fetchLandlord = async () => {
      try {
        const res = await fetch(`/api/user/${listing.userRef}`);
        const data = await res.json();
        setLandlord(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchLandlord();
  }, listing.userRef);

  const handleChange = (e) => {
    setMessage(e.target.value);
  };

  return (
    <>
      {landlord && (
        <div className="flex flex-col gap-2">
          <p>
            Contact <span className="font-semibold">{landlord.username}</span>{" "}
            for{" "}
            <span className="font-semibold">{listing.name.toLowerCase()}</span>
          </p>
          <textarea
            className="w-full border p-3 rounded-lg"
            name="message"
            id="message"
            rows={2}
            value={message}
            onChange={handleChange}
            placeholder="Enter your message here"
          />
          <Link
            className="bg-slate-700 text-white text-center p-3 uppercase hover:opacity-95 rounded-lg"
            to={`mailto:${landlord.email}?subject=Regarding ${listing.name}&body=${message}`}
          >
            Send message
          </Link>
        </div>
      )}
    </>
  );
}
