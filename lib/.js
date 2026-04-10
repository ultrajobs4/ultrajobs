
export async function submitAdmission(data: any) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_XANO_API_URL}/admissions`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) {
    throw new Error("Erreur API");
  }

  return res.json();
}
