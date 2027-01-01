/** The fake AI fails with a picture of this width. */
export const REFUSED_WIDTH = 13;
/** What both models spend on a picture. */
export const NEURONS = 40;

/**
 * They write row 1 in two ways, leave out row 2, which is a drawing, differ in
 * row 3, and add a row that is not there.
 */
export const SLOPPY = {
  first: "Here it is:\n1: x^2 = 4\n3: x = 2\n9: y",
  second: "1: $x^{2}=4$\n\n3: $X = 2$",
};
