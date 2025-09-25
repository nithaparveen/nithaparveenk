import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

class AboutSection extends StatelessWidget {
  const AboutSection({super.key});

  @override
  Widget build(BuildContext context) {
    final isDesktop = MediaQuery.of(context).size.width > kDesktopWidth;
    
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: <Widget>[
        Text('About Me', style: Theme.of(context).textTheme.headlineMedium),
        const Divider(color: kAccentColor, thickness: 3, endIndent: 250),
        const SizedBox(height: 40),
        
        isDesktop
            ? Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: const [
                  Expanded(flex: 2, child: _BioText()),
                  SizedBox(width: 80),
                  Expanded(flex: 1, child: _SkillsList()),
                ],
              )
            : Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: const [
                  _BioText(),
                  SizedBox(height: 50),
                  _SkillsList(),
                ],
              ),
      ],
    );
  }
}

class _BioText extends StatelessWidget {
  const _BioText();

  @override
  Widget build(BuildContext context) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'A passionate developer with a knack for building scalable and pixel-perfect applications.',
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 20),
        Text(
          'I am a Dart and Flutter developer with over 3 years of experience in creating cross-platform solutions. My background is in full-stack development, but I specialize in crafting beautiful and highly performant user interfaces for web, mobile, and desktop.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
        const SizedBox(height: 10),
        Text(
          'I believe that the best products come from a deep understanding of user needs combined with modern development practices, such as modular architecture (Riverpod/BLoC) and comprehensive testing.',
          style: Theme.of(context).textTheme.bodyMedium,
        ),
      ],
    );
  }
}

class _SkillsList extends StatelessWidget {
  const _SkillsList();

  @override
  Widget build(BuildContext context) {
    const List<String> skills = [
      'Flutter & Dart',
      'Responsive Design',
      'Riverpod/BLoC',
      'REST APIs',
      'Firebase/Supabase',
      'Git & CI/CD',
    ];

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Core Competencies',
          style: Theme.of(context).textTheme.bodyLarge!.copyWith(color: kPrimaryColor, fontWeight: FontWeight.bold),
        ),
        const SizedBox(height: 15),
        ...skills.map((skill) => Padding(
              padding: const EdgeInsets.only(bottom: 8.0),
              child: Row(
                children: [
                  const Icon(Icons.check_circle_outline, color: kAccentColor, size: 18),
                  const SizedBox(width: 10),
                  Text(skill, style: Theme.of(context).textTheme.bodyMedium),
                ],
              ),
            )).toList(),
      ],
    );
  }
}