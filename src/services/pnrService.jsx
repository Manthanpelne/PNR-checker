

export const fetchPNRStatusFromAPI = async (pnrNumber) => {
  try {
    const response = await fetch(`https://real-time-pnr-status-api-for-indian-railways.p.rapidapi.com/name/${pnrNumber}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        'X-RapidAPI-Key': 'c471a08939msh0b6eb53ade80a53p188906jsndf3c44fdf05c', // If using RapidAPI
        'X-RapidAPI-Host': 'real-time-pnr-status-api-for-indian-railways.p.rapidapi.com',
      },
    });

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error('PNR not found. Please check your PNR number and try again.');
      }
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    console.log("Data:",data)
    // Transform the API response to match your data structure
    return {
     pnrNumber: data.pnrNo,
  trainNumber: data.trainNum,
  trainName: data.trainName,
  from: data.stationFrom,
  to: data.stationTo,
  dateOfJourney: data.departureDate.split(' ')[0],
  departureTime: data.departureDate.split(' ')[1],
  chartStatus: data.chartStts,
  passengers: data.passengerDetailsDTO.map((passenger) => ({
    name: passenger.displayName, // or passenger.name, depending on preference
    age: passenger.age,
    gender: passenger.gender,
    bookingStatus: passenger.seatStts,
    coach: passenger.coachNo,
    seatNumber: passenger.seatNo,
      })),
    };
  } catch (error) {
    if (error instanceof Error) {
   
      console.log(error)
    }
    throw new Error('Failed to fetch PNR status. Please try again later.');
  }
};
