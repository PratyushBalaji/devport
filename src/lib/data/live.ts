// Hand-copied snapshots for the two "live" project widgets.
// TODO: replace with small JSON endpoints exposed by each project
// (trainset-tracker fleet summary, chennai-metro daily ridership) and fetch them at build time.

export const fleet = {
	asOf: '2026-11-27',
	inService: 80,
	testing: 15,
	inTransit: 0,
	pending: 64
};

// CMRL's own "Total QR" also counts Smart Value Pass and TVM tickets;
// those are moved into `other` so the parts add up to the total.
export const ridership = {
	date: '2026-11-26',
	total: 299452,
	ncmc: 186404, // Singara Chennai (NCMC) card
	qr: 109592,
	other: 3456 // smart value pass 3,328 + TVM 128 (+ closed-loop / store value cards, 0)
};
