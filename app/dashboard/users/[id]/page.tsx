import React from "react";

const Page = async ({ params }: { params: { id: string } }) => {
  const { id } = await params;

  return <div className="text-3xl font-bold underline">Profile {id}</div>;
};

export default Page;
