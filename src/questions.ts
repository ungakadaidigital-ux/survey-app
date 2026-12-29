// Ported 1:1 from the browser prototype (survey-app.jsx) so field names / option
// lists never drift between the demo and the production app.

export const EDUCATION = ["படிக்கலை","5ம் வகுப்பு வரை","8ம் வகுப்பு வரை","10ம் வகுப்பு","12ம் வகுப்பு","டிகிரி","முதுகலை/அதற்கு மேல்"];
export const OCCUPATION = ["வேளாண்மை","கூலி வேலை","அரசு வேலை","தனியார் வேலை","சுயதொழில்","வேலையில்லை","மற்றவை"];
export const SCHEMES_AID = ["முதியோர் உதவித்தொகை","மகளிர் உரிமைத்தொகை","ஊனமுற்றோர் உதவித்தொகை","விதவை உதவித்தொகை","பிற"];
export const SCHEMES_CARD = ["பச்சை ரேஷன் கார்டு","வெள்ளை ரேஷன் கார்டு","நீல ரேஷன் கார்டு","இலவச வீடு திட்டம்","இலவச கல்வி திட்டம்","CMCHIS/Ayushman Bharat","பிற"];
export const OWNERSHIP = ["சொந்தம்","வாடகை","உறவினர் வீடு"];
export const HOUSE_TYPE = ["கூரை வீடு","ஓடு வீடு","மாடி வீடு","குடிசை"];
export const WATER = ["அரசு குழாய்","தனி கிணறு","டேங்கர்","பிற"];
export const INCOME_BAND = ["0–10,000","10,001–20,000","20,001–40,000","40,001+"];
export const INCOME_SOURCE = ["வேளாண்மை","கூலி","அரசு வேலை","தனியார் வேலை","தொழில்"];
export const VEHICLE = ["இருசக்கர வாகனம்","நான்கு சக்கர வாகனம்","இல்லை"];
export const DEBT_SOURCE = ["வங்கி","தனியார்","சுய உதவி குழு"];
export const SCHOOL_TYPE = ["அரசு பள்ளி","தனியார் பள்ளி","இரண்டும்","பொருந்தாது"];
export const DIGITAL = ["மொபைல்","இணையம்","வங்கி கணக்கு","UPI"];
export const ISSUES = ["வேலைவாய்ப்பு இல்லை","போதிய வருமானம் இல்லை","வீட்டு வசதி பிரச்சனை","கடன் சுமை","கல்வி செலவு","சுகாதார செலவு","குடிநீர் பிரச்சனை","மற்றவை"];
export const SUPPORT = ["வேலைவாய்ப்பு உதவி","சுயதொழில் மூலதனம்","வீட்டுவசதி உதவி","கல்வி உதவி","சுகாதார உதவி","திறன் பயிற்சி","மற்றவை"];

// question_id -> answer_type map, used when flattening SurveyFormState into the
// `answers` object sent to the backend / stored in payload_json.
export const QUESTION_TYPES: Record<string, "text" | "number" | "single_choice" | "multi_choice" | "boolean"> = {
  headName: "text", gender: "single_choice", age: "number", education: "single_choice",
  occupation: "single_choice", occupationOther: "text",
  familySize: "number", childrenUnder18: "number", eldersOver60: "number",
  hasDisabled: "boolean", disabledSupport: "text",
  govtAid: "multi_choice", schemeCards: "multi_choice",
  ownership: "single_choice", houseType: "single_choice", houseAge: "number",
  water: "single_choice", electricity: "boolean", toilet: "boolean",
  incomeBand: "single_choice", incomeSource: "multi_choice", vehicle: "multi_choice",
  hasLand: "boolean", landDetail: "text", hasDebt: "boolean", debtSource: "single_choice",
  unemployedCount: "number", higherEdCount: "number", shgMember: "boolean",
  schoolType: "single_choice", digitalUse: "multi_choice",
  socialOrgMember: "boolean", socialOrgDetail: "text",
  issues: "multi_choice", issuesOther: "text", support: "multi_choice", supportOther: "text",
};
