"""Known official airport operating restrictions for the summer 2027 dataset."""
# Airport FAQ specifies no flights from Feb 1 through July 18 inclusive;
# commercial flying resumes on July 19.
# https://www.eindhovenairport.nl/en/runway-closure-passengers
AIRPORT_CLOSURES = {"EIN": [("2027-02-01", "2027-07-18")]}

def flight_allowed(origin, destination, departure_date, arrival_date=None):
    def open_on(airport, day):
        return not any(start <= day <= end for start, end in AIRPORT_CLOSURES.get(airport, ()))
    return open_on(origin, departure_date) and open_on(destination, arrival_date or departure_date)
