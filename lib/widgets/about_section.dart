import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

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
        const Divider(color: kAccentColor, thickness: 3, endIndent: 200),
        const SizedBox(height: 20),
       _SummaryCard(),
      ],
    );
  }
}

class _ProfileCard extends StatelessWidget {
  const _ProfileCard();

  @override
  Widget build(BuildContext context) {
    return Card(
      elevation: 2,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
      child: Padding(
        padding: const EdgeInsets.all(18.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: const [
            Text('parveennitha@gmail.com'),
            SizedBox(height: 8),
            Text('+91 9656844814'),
            SizedBox(height: 8),
            Text('Malappuram, Kerala IN'),
            SizedBox(height: 16),
            Text('Profiles', style: TextStyle(fontWeight: FontWeight.bold)),
            SizedBox(height: 8),
            Text('https://www.linkedin.com/in/nithaparveenk/'),
            SizedBox(height: 4),
            Text('https://github.com/nithaparveen'),
          ],
        ),
      ),
    );
  }
}

class _SummaryCard extends StatelessWidget {
  const _SummaryCard();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: const [
        Text(
          'Summary',
          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
        ),
        SizedBox(height: 8),
        Text(
          'Dynamic Mobile Application Developer specializing in Flutter and Dart development. Proven ability to enhance user experiences through effective API integration. A collaborative team player committed to clean code practices and real-time communication solutions.',
        ),
        SizedBox(height: 18),
        Text(
          'Skills',
          style: TextStyle(fontWeight: FontWeight.bold, fontSize: 16),
        ),
        SkillsList(),
        SizedBox(height: 8),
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
      'API integration and testing',
      'Version control with Git',
      'UI/UX design principles',
      'RESTful API integration',
      'CRM app development',
      'Clean code practices',
      'State management strategies',
      'Figma for design collaboration',
      'Push notification implementation',
      'Real-time communication setup',
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: skills
          .map(
            (s) => Padding(
              padding: const EdgeInsets.symmetric(vertical: 4.0),
              child: Row(
                children: [
                  const Icon(Icons.arrow_right, size: 18, color: kAccentColor),
                  const SizedBox(width: 8),
                  Expanded(child: Text(s)),
                ],
              ),
            ),
          )
          .toList(),
    );
  }
}
