import Link from "next/link";
import React from "react";

const Users = () => {
  return (
    <div>
      <div>Users Page works!</div>
      <Link href="/dashboard/users/1">User 1</Link>
      <Link href="/dashboard/users/2">User 2</Link>
      <Link href="/dashboard/users/3">User 3</Link>
    </div>
  );
};

export default Users;
