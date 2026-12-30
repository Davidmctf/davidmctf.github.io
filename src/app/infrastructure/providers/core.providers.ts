import { makeEnvironmentProviders } from '@angular/core';
import { ProfileRepository } from '@core/repositories/profile.repository';
import { ProfileStaticRepository } from '@data/repositories/profile-static.repository';

export function provideCoreFeature() {
  return makeEnvironmentProviders([
    { provide: ProfileRepository, useExisting: ProfileStaticRepository },
  ]);
}
