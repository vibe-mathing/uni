import Mathlib.Analysis.SpecialFunctions.Complex.Arg
import Mathlib.Tactic.NormNum
import Mathlib.Tactic.NormNum.RealSqrt

/-! Exact answers to the two original trigonometry exercises in the linear algebra workbook.
Run from the LeanGame project with `lake env lean /absolute/path/to/Practice.lean`. -/

namespace LinAlg.TrigPractice

open Complex Real

/-- Lesson 1, `trig-unit-circle`. The real coordinate is negative in quadrant II. -/
theorem unit_circle :
    let z : ℂ := ⟨-3, 4⟩
    ‖z‖ = 5 ∧
    (z / (‖z‖ : ℂ)).re = -3 / 5 ∧ (z / (‖z‖ : ℂ)).im = 4 / 5 ∧
    Real.cos z.arg = -3 / 5 ∧ Real.sin z.arg = 4 / 5 := by
  let z : ℂ := ⟨-3, 4⟩
  have h : ‖z‖ = 5 := by
    norm_num [z, Complex.norm_def, Complex.normSq_apply]
  have hn : z ≠ 0 := norm_ne_zero_iff.mp (by rw [h]; norm_num)
  change ‖z‖ = 5 ∧ _
  refine ⟨h, ?_, ?_, ?_, ?_⟩
  · change (z / (‖z‖ : ℂ)).re = _
    rw [h]
    norm_num [z, Complex.div_re, Complex.normSq_apply]
  · change (z / (‖z‖ : ℂ)).im = _
    rw [h]
    norm_num [z, Complex.div_im, Complex.normSq_apply]
  · change Real.cos z.arg = _
    rw [Complex.cos_arg hn, h]
  · change Real.sin z.arg = _
    rw [Complex.sin_arg, h]

/-- Lesson 3, `trig-quarter-turn`. Multiplication by i rotates counterclockwise by π/2. -/
theorem quarter_turn :
    let p : ℂ := ⟨3, 4⟩
    Real.cos (p.arg + π / 2) = -4 / 5 ∧ Real.sin (p.arg + π / 2) = 3 / 5 ∧
    (I * p).re = -4 ∧ (I * p).im = 3 ∧ ‖I * p‖ = ‖p‖ := by
  let p : ℂ := ⟨3, 4⟩
  have h : ‖p‖ = 5 := by
    norm_num [p, Complex.norm_def, Complex.normSq_apply]
  have hn : p ≠ 0 := norm_ne_zero_iff.mp (by rw [h]; norm_num)
  change Real.cos (p.arg + π / 2) = _ ∧ Real.sin (p.arg + π / 2) = _ ∧
    (I * p).re = _ ∧ (I * p).im = _ ∧ ‖I * p‖ = ‖p‖
  rw [Real.cos_add_pi_div_two, Real.sin_add_pi_div_two, Complex.sin_arg, Complex.cos_arg hn, h]
  norm_num [p, Complex.mul_re, Complex.mul_im, norm_mul, Complex.norm_def, Complex.normSq_apply]

#print axioms unit_circle
#print axioms quarter_turn

end LinAlg.TrigPractice
