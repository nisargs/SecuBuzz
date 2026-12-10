const fs = require('fs');
const path = require('path');
const { withDangerousMod } = require('expo/config-plugins');

/**
 * Expo config plugin that adds native Android `actionStartActivity` deep-link
 * support to `expo-widgets` when a Button has `label="open_story"`.
 */
module.exports = function withWidgetDeepLink(config) {
  return withDangerousMod(config, [
    'android',
    async (modConfig) => {
      const targetFile = path.join(
        modConfig.modRequest.projectRoot,
        'node_modules',
        'expo-widgets',
        'android',
        'src',
        'main',
        'java',
        'expo',
        'modules',
        'widgets',
        'ExpoWidgetEmittableTree.kt'
      );

      if (!fs.existsSync(targetFile)) {
        return modConfig;
      }

      let content = fs.readFileSync(targetFile, 'utf8');
      if (content.includes('open_story')) {
        return modConfig;
      }

      // Add required Android Intent/Uri and Glance actionStartActivity imports
      content = content.replace(
        'import androidx.glance.action.clickable',
        [
          'import android.content.Intent',
          'import android.net.Uri',
          'import androidx.glance.action.clickable',
          'import androidx.glance.appwidget.action.actionStartActivity',
        ].join('\n')
      );

      // Replace `val action =` in toPeekButton to launch deepLink when label == "open_story"
      const oldActionBlock = `  val action =
    props.target?.let { target -> WidgetInteraction(source, target).toGlanceAction(converterContext.applicationContext) }`;

      const newActionBlock = `  val action = if (props.label == "open_story" && source is InteractionSource.Widget) {
    val widgetProps = WidgetsLayoutRegistry.props(converterContext.applicationContext, source.name)
    val slides = widgetProps?.get("slides") as? List<*>
    val activeIdx = (widgetProps?.get("activeIndex") as? Number)?.toInt() ?: 0
    val currentSlide = slides?.getOrNull(activeIdx) as? Map<*, *>
    val deepLink = (currentSlide?.get("deepLink") as? String)?.takeIf { it.isNotBlank() } ?: "secubuzz://"
    val launchIntent = Intent(Intent.ACTION_VIEW, Uri.parse(deepLink)).apply {
      setPackage(converterContext.applicationContext.packageName)
      addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TOP)
    }
    actionStartActivity(launchIntent)
  } else {
    props.target?.let { target -> WidgetInteraction(source, target).toGlanceAction(converterContext.applicationContext) }
  }`;

      if (content.includes(oldActionBlock)) {
        content = content.replace(oldActionBlock, newActionBlock);
        fs.writeFileSync(targetFile, content, 'utf8');
      }

      return modConfig;
    },
  ]);
};
