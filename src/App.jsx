import RegistrationForm from "./components/RegistrationForm.jsx";
import RegistrationList from "./components/RegistrationList.jsx";

export default function App() {
  return (
    <main>
      <h1>Tournament sign-up</h1>
      <div className="layout">
        <RegistrationForm />
        <RegistrationList />
      </div>
    </main>
  );
}
