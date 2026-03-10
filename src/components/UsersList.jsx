const UsersList = ({ users, currentUser }) => {
  return (
    <div className="w-64 bg-white border-l border-gray-200 p-4 overflow-y-auto">
      <h2 className="text-lg font-bold text-gray-800 mb-4 flex items-center">
        <span className="mr-2">👥</span>
        Online Users ({users.length})
      </h2>
      <div className="space-y-2">
        {users.map((user, index) => (
          <div
            key={index}
            className={`flex items-center space-x-2 p-2 rounded-lg ${
              user === currentUser
                ? 'bg-blue-100 border-2 border-blue-500'
                : 'bg-gray-50 hover:bg-gray-100'
            }`}
          >
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span
              className={`font-medium ${
                user === currentUser ? 'text-blue-700' : 'text-gray-700'
              }`}
            >
              {user}
              {user === currentUser && ' (You)'}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UsersList;
