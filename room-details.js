
document.addEventListener("DOMContentLoaded", function () {

    // =====================================
    // 1. MOBILE NAVIGATION
    // =====================================

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {
        menuToggle.addEventListener("click", function () {
            navLinks.classList.toggle("active");
        });
    }


    // =====================================
    // 2. GET SELECTED HOTEL INFORMATION
    // =====================================

    const params = new URLSearchParams(window.location.search);

    const hotelId = params.get("hotel");
    const hotelName = params.get("name");
    const hotelLocation = params.get("location");

    const roomHotelName = document.getElementById("roomHotelName");
    const roomHotelLocation = document.getElementById("roomHotelLocation");

    if (roomHotelName) {
        roomHotelName.textContent =
            hotelName || "Your Selected Hotel";
    }

    if (roomHotelLocation) {
        roomHotelLocation.textContent =
            hotelLocation || "Madikeri, Coorg";
    }


    // =====================================
    // 3. ROOM SELECTION
    // =====================================

    const roomButtons = document.querySelectorAll(".select-room-btn");
    const selectionMessage = document.getElementById("roomSelectionMessage");

    roomButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedRoom = button.dataset.room;

            const roomDetails = {
                deluxe: {
                    name: "Deluxe Room",
                    price: 5000
                },

                premium: {
                    name: "Premium Room",
                    price: 7500
                },

                suite: {
                    name: "Luxury Suite",
                    price: 10000
                }
            };

            const room = roomDetails[selectedRoom];

            if (!room) {
                if (selectionMessage) {
                    selectionMessage.textContent =
                        "Unable to find this room. Please try again.";
                }
                return;
            }

            // Save selected room details
            localStorage.setItem("selectedRoom", selectedRoom);
            localStorage.setItem("selectedRoomName", room.name);
            localStorage.setItem("selectedRoomPrice", room.price);

            // Save selected hotel details if available
            if (hotelId) {
                localStorage.setItem("selectedHotelId", hotelId);
            }

            if (hotelName) {
                localStorage.setItem("selectedHotelName", hotelName);
            }

            if (hotelLocation) {
                localStorage.setItem("selectedHotelLocation", hotelLocation);
            }

            if (selectionMessage) {
                selectionMessage.textContent =
                    room.name + " selected successfully!";
            }

            // Continue to booking page
            setTimeout(function () {
                window.location.href = "booking.html";
            }, 500);

        });

    });

});
