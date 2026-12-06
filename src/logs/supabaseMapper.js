/**
 * Formats a completed BriefReady submission into a clean, easy-to-read
 * user-details payload ready for Supabase storage and database insertion.
 */
export function buildSupabasePayload(submission) {
  const {
    referenceId,
    submittedAt,
    projectIdea,
    answers = {},
    selectedTemplates = [],
    contactInfo = {},
  } = submission;

  const userDetails = {
    reference_id: referenceId,
    submitted_at: submittedAt,
    user: {
      full_name: (contactInfo.fullName || '').trim(),
      email: (contactInfo.email || '').trim(),
      notes: (contactInfo.notes || '').trim(),
    },
    project: {
      project_name: answers.project_name || 'Untitled Project',
      website_category: answers.website_category || '',
      original_idea: projectIdea || '',
      target_audience: answers.target_audience || '',
      visual_style: answers.visual_style || '',
      color_scheme: {
        name: answers.color_scheme?.name || 'Custom Palette',
        primary: answers.color_scheme?.primary || '#3B5BDB',
        secondary: answers.color_scheme?.secondary || '#EEF2FF',
      },
      selected_features: Array.isArray(answers.core_features)
        ? answers.core_features
        : [],
    },
    selected_templates: selectedTemplates.map((tpl) => {
      const fileName = (tpl.previewImage || '').split('/').pop() || `${tpl.id}.svg`;
      return {
        id: tpl.id,
        name: tpl.name,
        style: tpl.styleTag,
        image_file: fileName,
        local_image_path: `./images/${fileName}`,
        source_image_path: tpl.previewImage,
        supabase_storage_path: `briefs/${referenceId}/${fileName}`,
      };
    }),
  };

  return userDetails;
}
