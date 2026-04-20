function UserCard({ user }) {
  return (
    <div className="card">
      <img
        src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.id}`}
        alt="profile"
      />

      <h3>Name: {user.name}</h3>
      <p>
        <strong>Job Title:</strong> Marketing
      </p>

      <p>
        <strong>Department:</strong> Design
      </p>

      <p>
        <strong>Office Phone:</strong> {user.phone}
      </p>

      <p>
        <strong>Mobile:</strong> +0987654321
      </p>

      <p>
        <strong>Email:</strong> {user.email}
      </p>
    </div>
  );
}

export default UserCard;