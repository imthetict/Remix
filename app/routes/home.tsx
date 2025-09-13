import { Form } from "react-router";
import type { Route } from "./+types/home";

export function meta({ }: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export async function clientAction({
  request,
}: Route.ClientActionArgs) {
  let formData = await request.formData();
  let title = formData.get("title");
  //let project = await someApi.updateProject({ title });
  //return project;
}

export default function Home() {
  return <div className="bg-gray-400 flex h-screen">
    <div className="bg-green-900/90 rounded-2xl p-5 m-auto text-white">
      <Form method="POST">
        <div className="text-center p-1 text-3xl">Sign Up</div>
        <div className="flex p-1">
          <div><input type="text" className="border-1 p-1 pl-2 rounded-2xl" placeholder="Name" /></div>
          <div><label></label></div>
        </div>
        <div className="flex p-1">
          <div><input type="text" className="border-1 p-1 pl-2 rounded-2xl" placeholder="Username" /></div>
          <div><label></label></div>
        </div>
        <div className="flex p-1">
          <div><input type="password" className="border-1 p-1 pl-2 rounded-2xl" placeholder="Password" /></div>
          <div><label></label></div>
        </div>
        <div className="flex p-1">
          <button type="submit" className="p-2 w-full text-2xl border-white border-1 rounded-2xl">Login</button>
        </div>
      </Form>
    </div>
  </div>;
}
