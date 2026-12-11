<?php

namespace Tests\Feature\Controllers\Api;

use App\Enums\Visibility;
use App\Models\Location;
use App\Models\TimestampedUserWaypoint;
use App\Models\User;
use App\Repositories\LocationRepository;
use App\Repositories\PostRepository;
use Clickbar\Magellan\Data\Geometries\Point;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Passport\Passport;
use Tests\TestCase;

class H3CellControllerTest extends TestCase
{
    use RefreshDatabase;

    private const string BERLIN_CELL = '8a1f1d48945ffff';

    private function checkInAtBerlin(User $user)
    {
        $location = Location::factory()->create(['location' => Point::makeGeodetic(52.52, 13.405)]);

        return app(PostRepository::class)->storeLocation($user, $location, Visibility::PUBLIC);
    }

    public function test_check_in_cell_is_visited_until_the_check_in_is_deleted(): void
    {
        $user = User::factory()->create();
        Passport::actingAs($user, ['*']);
        $post = $this->checkInAtBerlin($user);

        $this->getJson('/api/statistics/h3-cells')->assertOk()->assertExactJson(['cells' => [self::BERLIN_CELL]]);

        app(PostRepository::class)->delete($post);

        $this->getJson('/api/statistics/h3-cells')->assertOk()->assertExactJson(['cells' => []]);
    }

    public function test_cell_stays_visited_through_a_pruned_waypoint_after_the_check_in_is_deleted(): void
    {
        $user = User::factory()->create();
        Passport::actingAs($user, ['*']);
        $post = $this->checkInAtBerlin($user);
        app(LocationRepository::class)->createTimestampedUserWaypoint($user->id, Point::makeGeodetic(52.52, 13.405));

        TimestampedUserWaypoint::query()->delete();
        app(PostRepository::class)->delete($post);

        $this->getJson('/api/statistics/h3-cells')->assertOk()->assertExactJson(['cells' => [self::BERLIN_CELL]]);
    }

    public function test_groups_cells_to_the_requested_resolution_and_viewport(): void
    {
        $user = User::factory()->create();
        Passport::actingAs($user, ['*']);
        $this->checkInAtBerlin($user);
        $berlinRes6 = '861f1d48fffffff';
        $munichRes4 = '841f8d7ffffffff';

        $this->getJson('/api/statistics/h3-cells?resolution=6')->assertOk()->assertExactJson(['cells' => [$berlinRes6]]);
        $this->getJson('/api/statistics/h3-cells?resolution=6&within[]=841f1d5ffffffff')->assertOk()->assertExactJson(['cells' => [$berlinRes6]]);
        $this->getJson('/api/statistics/h3-cells?resolution=6&within[]='.$munichRes4)->assertOk()->assertExactJson(['cells' => []]);
    }

    public function test_focus_is_the_region_with_the_most_visited_cells(): void
    {
        $user = User::factory()->create();
        Passport::actingAs($user, ['*']);

        $this->getJson('/api/statistics/h3-cells/focus')->assertOk()->assertExactJson(['cell' => null]);

        $this->checkInAtBerlin($user);
        app(LocationRepository::class)->createTimestampedUserWaypoint($user->id, Point::makeGeodetic(52.53, 13.41));
        app(LocationRepository::class)->createTimestampedUserWaypoint($user->id, Point::makeGeodetic(48.137, 11.575));

        $this->getJson('/api/statistics/h3-cells/focus')->assertOk()->assertExactJson(['cell' => '841f1d5ffffffff']);
    }

    public function test_rejects_invalid_parameters(): void
    {
        Passport::actingAs(User::factory()->create(), ['*']);

        $this->getJson('/api/statistics/h3-cells?resolution=11')->assertUnprocessable();
        $this->getJson('/api/statistics/h3-cells?within[]=nope')->assertUnprocessable();
    }

    public function test_only_returns_own_cells(): void
    {
        $this->checkInAtBerlin(User::factory()->create());
        Passport::actingAs(User::factory()->create(), ['*']);

        $this->getJson('/api/statistics/h3-cells')->assertOk()->assertExactJson(['cells' => []]);
    }

    public function test_requires_authentication(): void
    {
        $this->getJson('/api/statistics/h3-cells')->assertUnauthorized();
    }
}
