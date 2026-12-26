import 'package:flutter/material.dart';
import 'package:flutter_web/main.dart';

class ExperienceSection extends StatelessWidget {
  const ExperienceSection({super.key});

  @override
  Widget build(BuildContext context) {
    final width = MediaQuery.of(context).size.width;
    final isDesktop = width > kDesktopWidth;

    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(
          'Work Experience',
          style: Theme.of(context).textTheme.headlineMedium,
        ),
        // Use a simple, thin line below the heading
        const Divider(color: kImageAccent, thickness: 1.5, height: 20, endIndent: 200), 
        const SizedBox(height: 20),
        Column(
          children: const [
            // Use the updated, cleaner ExperienceEntry
            ExperienceEntry(
              title: 'Mobile Application Developer',
              company: 'UPC Group',
              location: 'Dubai, United Arab Emirates',
              duration: 'June 2025 - Present',
              bullets: [
                'Created seamless application interfaces to improve user experience',
'Maintained open lines of communication with clients throughout the development process securing customer satisfaction',
'Streamlined app functionality by debugging complex software issues',
'Developed cutting-edge mobile applications by utilising advanced coding skills',
              ],
            ),
            // Replaced SizedBox with a separator for the list
            EntrySeparator(),
            ExperienceEntry(
              title: 'Mobile Application Developer',
              company: 'Spiderworks Technologies Pvt Ltd',
              location: 'Ernakulam, Kerala IN',
              duration: 'July 2024 - June 2025',
              bullets: [
                'Developed mobile applications with Flutter for diverse client projects.',
                'Collaborated with designers to create intuitive user interfaces.',
                'Assisted in troubleshooting and debugging existing applications.',
                'Participated in team meetings to evaluate project progress.',
              ],
            ),
            EntrySeparator(),
            ExperienceEntry(
              title: 'Flutter Developer Intern',
              company: 'Luminar TechnoHub',
              location: 'Ernakulam, Kerala IN',
              duration: 'February 2024 - July 2024',
              bullets: [
                'Designed, developed and implemented firmware to support embedded product concepts.',
                'Integrated RESTful APIs to enhance app functionality.',
                'Recommended improvements to facilitate team workflow.',
              ],
            ),
          ],
        ),
      ],
    );
  }
}

// --- NEW WIDGET: Separator for Experience Entries ---
class EntrySeparator extends StatelessWidget {
  const EntrySeparator({super.key});
  
  @override
  Widget build(BuildContext context) {
    return Container(
      margin: const EdgeInsets.symmetric(vertical: 30),
      child: Divider(
        color: kImageAccent.withOpacity(0.3), // Subtle gold line
        thickness: 0.5,
        height: 1,
      ),
    );
  }
}

// --- RENAMED & UPDATED: ExperienceCard -> ExperienceEntry ---
class ExperienceEntry extends StatelessWidget {
  final String title;
  final String company;
  final String location;
  final String duration;
  final List<String> bullets;
  const ExperienceEntry({
    required this.title,
    required this.company,
    required this.location,
    required this.duration,
    required this.bullets,
    super.key
  });

  @override
  Widget build(BuildContext context) {
    // Replaced Card with simple Container/Padding for minimalist look
    return Padding(
      padding: const EdgeInsets.all(4.0), 
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            title,
            style: Theme.of(context).textTheme.bodyLarge!.copyWith(
              fontWeight: FontWeight.w600,
              color: kPrimaryText, // Ensure Title is pure white
            ),
          ),
          const SizedBox(height: 4),
          // Company and duration now stand out slightly with a hint of gold
          Text(
            '$company | $duration',
            style: Theme.of(context).textTheme.bodyMedium!.copyWith(
              color: kImageAccent,
            ),
          ),
          const SizedBox(height: 4),
          Text(
            location,
            style: Theme.of(context).textTheme.bodyMedium!.copyWith(
              color: kSecondaryText.withOpacity(0.7),
            ),
          ),
          const SizedBox(height: 12),
          ...bullets.map(
            (b) => Padding(
              padding: const EdgeInsets.symmetric(vertical: 3.0),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  // Use a filled circle instead of a dash/bullet for elegance
                  Padding(
                    padding: const EdgeInsets.only(top: 6.0, right: 8.0),
                    child: Icon(Icons.circle, size: 6, color: kImageAccent),
                  ),
                  Expanded(
                    child: Text(
                      b,
                      style: Theme.of(context).textTheme.bodyMedium!.copyWith(height: 1.5),
                    ),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}