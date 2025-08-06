import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Link, useParams } from "react-router-dom";
import newRequest from "../../../../api/utils/newRequest";
import "./message.scss";

const Message = () => {
  const { id } = useParams();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const queryClient = useQueryClient();

  // Fetch messages for this conversation
  const {
    isLoading,
    error,
    data = [],
  } = useQuery({
    queryKey: ["message", id],
    queryFn: () =>
      newRequest.get(`/message/${id}`).then((res) => res.data),
    enabled: !!id, // ✅ prevents query from firing if id is undefined
  });

  // Send new message
  const mutation = useMutation({
    mutationFn: (message) => newRequest.post(`/message`, message),
    onSuccess: () => {
      queryClient.invalidateQueries(["message", id]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const messageText = e.target.elements.message.value.trim();

    if (!messageText) return;

    mutation.mutate({
      conversationId: id,
      desc: messageText,
    });

    e.target.reset(); // ✅ Clear the input field
  };

  return (
    <div className="message">
      <div className="container">
        <span className="breadcrumbs">
          <Link to="/messages">Messages</Link> {">"} Conversation
        </span>

        {isLoading ? (
          <p>Loading messages...</p>
        ) : error ? (
          <p>Something went wrong while loading messages.</p>
        ) : (
          <div className="messages">
            {data.length > 0 ? (
              data.map((m) => (
                <div
                  className={
                    m.userId === currentUser?._id ? "owner item" : "item"
                  }
                  key={m._id}
                >
                  <img
                    src="https://images.pexels.com/photos/270408/pexels-photo-270408.jpeg?auto=compress&cs=tinysrgb&w=1600"
                    alt="profile"
                  />
                  <p>{m.desc}</p>
                </div>
              ))
            ) : (
              <p className="no-messages">No messages in this conversation yet.</p>
            )}
          </div>
        )}

        <hr />

        <form className="write" onSubmit={handleSubmit}>
          <textarea
            name="message"
            placeholder="Write a message..."
            rows="3"
            required
          />
          <button type="submit" disabled={mutation.isPending}>
            {mutation.isPending ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Message;
