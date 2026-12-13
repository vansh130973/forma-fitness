# Forma weekly diet update

The five-meal plan is used for dates from 2026-12-13. Dates before that retain the original three-meal plan. Dates with existing old meal logs keep the old plan unless new-plan meals are already logged. Mixed logs remain visible and removable. All 21 historical IDs and their original macro values are preserved; new IDs start with `v2-`. The same catalogue is used on web and Android, so deploy both versions.

35 scheduled meal entries use the 18 recipes from the provided plan. Recipe details include direct cooking links or labeled YouTube searches. The pre-workout banana is optional on Sunday. Macro figures are approximate, using the generic assumptions and quantities in `diet-nutrition-estimates.json`. They are not verified totals from the PDF, and may not meet 2,400 kcal or 140–160 g protein every day. Use the custom food entry instead of logging a planned meal if portions differ.

No backend schema changes. The original MongoDB authentication, state format, workout programme and progress tracking remain in place.

With the supplied portions, estimated daily totals are **2,491–2,738 kcal and 140–160 g protein**, including the banana. These exceed the 2,400 kcal target on every day; the original recipe portions were kept rather than silently changed. Adjust portions based on actual labels and dietary needs. Four direct video URLs and 14 search URLs are carried over from the original recipe book; availability was not rechecked.
