import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart'; // Ensure kClassicGold and kSecondaryText are accessible

class AboutSection extends StatelessWidget {
  const AboutSection({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'About & Summary',
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        // Use a simple, thin line below the heading
        const Divider(color: kImageAccent, thickness: 1.5, height: 20, endIndent: 200), 
        const SizedBox(height: 20),
       const _SummaryCard(), // Use const here for optimization
      ],
    );
  }
}

// ... (_ProfileCard remains unused in your current layout, so it can be deleted or ignored)

class _SummaryCard extends StatelessWidget {
  const _SummaryCard();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Summary',
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(
            fontWeight: FontWeight.bold,
            color: kPrimaryText, // Highlight in pure white
          ),
        ),
        const SizedBox(height: 8),
        Text(
          'Dynamic Mobile Application Developer specializing in Flutter and Dart development. Proven ability to enhance user experiences through effective API integration. A collaborative team player committed to clean code practices and real-time communication solutions.',
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(height: 1.6),
        ),
        const SizedBox(height: 30), // Increased spacing for cleaner separation
        Text(
          'Skills',
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(
            fontWeight: FontWeight.bold,
            color: kPrimaryText, // Highlight in pure white
          ),
        ),
        const SkillsList(),
        const SizedBox(height: 8),
      ],
    );
  }
}

class SkillsList extends StatelessWidget {
  const SkillsList({super.key});

  @override
  Widget build(BuildContext context) {
    const skills = [
      'Flutter & Dart development',
      'Mobile app development (Android/iOS)',
      'Cross-Platform development',
      'REST API integration',
      'Version control with Git',
      'UI/UX design principles',
      'CRM app development',
      'Clean code practices',
      'State management strategies',
      'Figma for design collaboration',
      'Push notification implementation',
      'Real-time communication setup',
      'Knowledge of Firebase','Github',
    ];

     return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: skills
          .map(
            (s) => Padding(
              padding: const EdgeInsets.symmetric(vertical: 4.0),
              child: Row(
                children: [
                  // Use a filled circle instead of an arrow for a cleaner look
                  Icon(Icons.circle, size: 6, color: kImageAccent), 
                  const SizedBox(width: 12),
                  Expanded(child: Text(s, style: Theme.of(context).textTheme.bodyMedium)),
                ],
              ),
            ),
          )
          .toList(),
    );
  }
}