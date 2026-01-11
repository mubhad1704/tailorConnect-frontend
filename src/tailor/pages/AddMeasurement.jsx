import React, { useState } from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";

const style = {
  position: "absolute",
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  border: "2px solid #000",
  boxShadow: 24,
  p: 4,
};
function AddMeasurement() {
  const [toggle, setToggle] = useState(true);
  const [open, setOpen] = React.useState(false);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const measurements = [
    {
      id: 1,
      customerName: "Ameen",
      garment: "Shirt",
      date: "2025-01-10",
    },
    {
      id: 2,
      customerName: "Fathima",
      garment: "Blouse",
      date: "2025-02-05",
    },
    {
      id: 3,
      customerName: "Rahul",
      garment: "Pant",
      date: "2025-02-20",
    },
  ];

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <div className="w-full flex justify-center items-center space-x-2 mb-10">
        <button
          onClick={() => setToggle(true)}
          className={`px-4 py-2 rounded ${
            toggle ? "bg-[#1F3A60] text-white" : "border"
          }`}
        >
          See Measurements
        </button>
        <button
          onClick={() => setToggle(false)}
          className={`px-4 py-2 rounded ${
            toggle ? "border" : "bg-[#1F3A60] text-white"
          }`}
        >
          Add Measurements
        </button>
      </div>
      {toggle == true ? (
        <div>
          <h2 className="text-3xl font-bold mb-6">Measurement History</h2>

          <div className="bg-white rounded-xl shadow-md overflow-hidden">
            <table className="w-full text-left">
              <thead className="bg-[#1F3A60] text-white">
                <tr>
                  <th className="p-4">Customer</th>
                  <th className="p-4">Garment</th>
                  <th className="p-4">Date</th>
                  <th className="p-4">Action</th>
                </tr>
              </thead>

              <tbody>
                {measurements.map((item) => (
                  <tr key={item.id} className="border-b hover:bg-gray-50">
                    <td className="p-4">{item.customerName}</td>
                    <td className="p-4">{item.garment}</td>
                    <td className="p-4">{item.date}</td>
                    <td className="p-4">
                      <button
                        className="text-[#1F3A60] font-medium hover:underline"
                        onClick={handleOpen}
                      >
                        View
                      </button>
                      <Modal
                        open={open}
                        onClose={handleClose}
                        aria-labelledby="modal-modal-title"
                        aria-describedby="modal-modal-description"
                      >
                        <Box sx={style}>
                          <Typography
                            id="modal-modal-title"
                            variant="h6"
                            component="h2"
                          >
                            Text in a modal
                          </Typography>
                          <Typography
                            id="modal-modal-description"
                            sx={{ mt: 2 }}
                          >
                            Duis mollis, est non commodo luctus, nisi erat
                            porttitor ligula.
                          </Typography>
                        </Box>
                      </Modal>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-3xl font-bold mb-6">Add Customer Measurements</h2>

          <div className="bg-white p-8 rounded-xl shadow-md max-w-4xl">
            {/* Customer Info */}
            <h3 className="text-xl font-semibold mb-4">Customer Details</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <input
                className="border p-2 rounded"
                placeholder="Customer Name"
              />
              <input
                className="border p-2 rounded"
                placeholder="Phone Number"
              />
            </div>
            <div>
              <select className="border p-2 rounded w-full mb-6">
                <option value="">Select Garment Type</option>
                <option>Shirt</option>
                <option>Pant</option>
                <option>Blouse</option>
                <option>Kurta</option>
                <option>Alteration</option>
              </select>
            </div>

            {/* Upper Body Measurements */}
            <h3 className="text-xl font-semibold mb-4">
              Upper Body Measurements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <input className="border p-2 rounded" placeholder="Chest" />
              <input className="border p-2 rounded" placeholder="Shoulder" />
              <input
                className="border p-2 rounded"
                placeholder="Sleeve Length"
              />
              <input className="border p-2 rounded" placeholder="Neck" />
              <input
                className="border p-2 rounded"
                placeholder="Waist (Upper)"
              />
              <input
                className="border p-2 rounded"
                placeholder="Shirt Length"
              />
            </div>

            {/* Lower Body Measurements */}
            <h3 className="text-xl font-semibold mb-4">
              Lower Body Measurements
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-8">
              <input className="border p-2 rounded" placeholder="Waist" />
              <input className="border p-2 rounded" placeholder="Hip" />
              <input className="border p-2 rounded" placeholder="Thigh" />
              <input className="border p-2 rounded" placeholder="Knee" />
              <input
                className="border p-2 rounded"
                placeholder="Bottom Length"
              />
              <input className="border p-2 rounded" placeholder="Ankle" />
            </div>

            {/* Notes */}
            <h3 className="text-xl font-semibold mb-4">Additional Notes</h3>
            <textarea
              className="border w-full p-3 rounded mb-6"
              placeholder="Fit preference, tight/loose, special notes..."
            />

            {/* Actions */}
            <div className="flex gap-4">
              <button className="bg-[#1F3A60] text-white px-6 py-2 rounded hover:bg-[#162C4A]">
                Save Measurements
              </button>
              <button className="border px-6 py-2 rounded hover:bg-gray-100">
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AddMeasurement;
