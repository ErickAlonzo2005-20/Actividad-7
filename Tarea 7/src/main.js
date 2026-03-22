import "./style.css";
import { createClient } from "@supabase/supabase-js";

const supabaseURL = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_KEY;

const supabase = createClient(supabaseURL, supabaseKey);

const button = document.querySelector("#btnCargar");
const tbody = document.querySelector("#tablaDatos");

button.addEventListener("click", async () => {
  const { data, error } = await supabase
  .from("ESTUDIANTE")
  .select("*")
  .order("id", { ascending: true });

  tbody.innerHTML = "";

  if (error) {
    console.error(error);
    return;
  }

  data.forEach((student) => {
    tbody.innerHTML += `
      <tr>
        <td>${student.id}</td>
        <td>${student.Nombre}</td>
        <td>${student.Apellido}</td>
        <td>${student.Telefono}</td>
        <td>${student.Carrera}</td>
      </tr>
    `;
  });
});