const MessageList = ({ messages, username, typingUsers, messagesEndRef }) => {
  const formatTime = (timestamp) => {
    if (!timestamp) return '';
    const date = new Date(timestamp);
    return date.toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-gray-50 to-white">
      {messages.map((msg, index) => {
        if (msg.type === 'system') {
          return (
            <div key={index} className="flex justify-center">
              <div className="bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-sm">
                {msg.message}
              </div>
            </div>
          );
        }

        const isOwnMessage = msg.username === username;

        return (
          <div
            key={index}
            className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl ${
                isOwnMessage
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-br-none'
                  : 'bg-white text-gray-800 shadow-md rounded-bl-none'
              }`}
            >
              {!isOwnMessage && (
                <div className="font-semibold text-sm mb-1 opacity-90">
                  {msg.username}
                </div>
              )}
              <div className="text-sm leading-relaxed">{msg.message}</div>
              <div
                className={`text-xs mt-1 ${
                  isOwnMessage ? 'text-blue-100' : 'text-gray-500'
                }`}
              >
                {formatTime(msg.timestamp)}
              </div>
            </div>
          </div>
        );
      })}
      
      {typingUsers.length > 0 && (
        <div className="flex justify-start">
          <div className="bg-gray-200 text-gray-600 px-4 py-2 rounded-full text-sm italic">
            {typingUsers.join(', ')} {typingUsers.length === 1 ? 'is' : 'are'} typing...
          </div>
        </div>
      )}
      
      <div ref={messagesEndRef} />
    </div>
  );
};

export default MessageList;
