const handleSubmitSelectedRows = async () => {
  const selectedRows = table
    .getSelectedRowModel()
    .rows
    .map(row => row.original);

  if (selectedRows.length === 0) {
    alert("Please select at least one row");
    return;
  }

  try {
    const response = await fetch("http://localhost:8080/api/users/selected", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(selectedRows),
    });

    if (!response.ok) {
      throw new Error("Failed to submit selected rows");
    }

    const result = await response.json();

    console.log("API Response:", result);
    alert("Selected rows submitted successfully!");

    // Clear selection after successful submission
    setRowSelection({});

  } catch (error) {
    console.error("Error submitting selected rows:", error);
    alert("Error submitting selected rows");
  }
};