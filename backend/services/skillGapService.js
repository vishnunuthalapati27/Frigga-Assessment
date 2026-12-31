const proficiencyScore = Object.freeze({
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Expert: 4
});

function normalized(value) {
  return value.trim().toLocaleLowerCase();
}

function analyzeSkillGap(requiredSkills, userSkills) {
  const skillsByName = new Map();
  for (const skill of userSkills) {
    const key = normalized(skill.name);
    const existing = skillsByName.get(key);
    if (!existing || proficiencyScore[skill.proficiency] > proficiencyScore[existing.proficiency]) {
      skillsByName.set(key, skill);
    }
  }

  let requiredScore = 0;
  let achievedScore = 0;
  const matchedSkills = [];
  const missingSkills = [];
  const skillsToImprove = [];

  for (const requirement of requiredSkills) {
    const targetScore = proficiencyScore[requirement.proficiency];
    requiredScore += targetScore;
    const skill = skillsByName.get(normalized(requirement.name));
    if (!skill) {
      missingSkills.push({ ...requirement.toObject?.() ?? requirement, priority: "high" });
      continue;
    }

    const currentScore = proficiencyScore[skill.proficiency];
    achievedScore += Math.min(currentScore, targetScore);
    const comparison = {
      name: requirement.name,
      requiredProficiency: requirement.proficiency,
      currentProficiency: skill.proficiency
    };
    if (currentScore >= targetScore) {
      matchedSkills.push(comparison);
    } else {
      skillsToImprove.push({ ...comparison, priority: currentScore + 1 < targetScore ? "high" : "medium" });
    }
  }

  return {
    readiness: requiredScore ? Math.round((achievedScore / requiredScore) * 100) : 0,
    matchedSkills,
    missingSkills,
    skillsToImprove,
    recommendations: [
      ...missingSkills.map(({ name }) => ({ skill: name, action: "Start learning this skill", priority: "high" })),
      ...skillsToImprove.map(({ name, requiredProficiency, priority }) => ({
        skill: name,
        action: `Build proficiency to ${requiredProficiency}`,
        priority
      }))
    ]
  };
}

module.exports = { analyzeSkillGap, proficiencyScore };
